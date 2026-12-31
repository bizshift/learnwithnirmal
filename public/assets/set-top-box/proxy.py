#!/usr/bin/env python3
"""Jio STB netcheck responder + ad-blocking HTTP proxy."""
import os, socket, socketserver, threading, json, argparse

ALLOW = {"jio.com", "google.com", "googleapis.com", "gstatic.com", "youtube.com",
         "googlevideo.com", "ytimg.com", "netflix.com", "hotstar.com",
         "primevideo.com", "disneyplus.com", "amazon.com"}

BLOCKLIST_FILE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "blocklist.txt")
try:
    with open(BLOCKLIST_FILE, encoding="utf-8", errors="ignore") as fh:
        BLOCKED = {l.strip().lower() for l in fh if l.strip() and not l.startswith("#")}
except Exception:
    BLOCKED = set()

def is_blocked(host):
    if not host:
        return False
    parts = host.lower().strip(".").split(".")
    for i in range(len(parts)):
        d = ".".join(parts[i:])
        if d in BLOCKED and d not in ALLOW:
            return True
    return False

def forge_netcheck():
    # base64(IV || AES-128-CBC(key="6bm2I7pTdBaeABX0", IV, PKCS7("FTTH")))
    return "UzLgdFHvJkBfRQiHnNQit+55dub3o1PbxIhuNZ7oJc8="

def relay(a, b):
    try:
        while True:
            data = a.recv(65536)
            if not data:
                break
            b.sendall(data)
    except Exception:
        pass
    finally:
        try:
            b.shutdown(socket.SHUT_WR)
        except Exception:
            pass

class Handler(socketserver.BaseRequestHandler):
    def handle(self):
        conn = self.request
        conn.settimeout(20)
        try:
            buf = b""
            while b"\r\n\r\n" not in buf and len(buf) < 65536:
                chunk = conn.recv(4096)
                if not chunk:
                    return
                buf += chunk
            head, _, rest = buf.partition(b"\r\n\r\n")
            lines = head.decode("latin1", "ignore").split("\r\n")
            if not lines or len(lines[0].split(" ")) < 3:
                conn.sendall(b"HTTP/1.1 400 Bad Request\r\n\r\n"); return
            method, target, version = lines[0].split(" ", 2)
            headers = lines[1:]

            if method.upper() == "CONNECT":
                host, _, port = target.partition(":")
                port = int(port or 443)
                if is_blocked(host):
                    conn.sendall(b"HTTP/1.1 502 Bad Gateway\r\nContent-Length: 0\r\nConnection: close\r\n\r\n")
                    print(f"[block] CONNECT {host}:{port}", flush=True)
                    return
                up = socket.create_connection((host, port), timeout=15)
                up.settimeout(None)      # keep tunnel alive while idle (HTTP/2, DoT)
                conn.settimeout(None)
                conn.sendall(b"HTTP/1.1 200 Connection Established\r\n\r\n")
                if rest:
                    up.sendall(rest)
                t = threading.Thread(target=relay, args=(up, conn), daemon=True); t.start()
                relay(conn, up)
                t.join()
                up.close()
                return

            if target.startswith("http://"):
                hostport, _, path = target[7:].partition("/")
                path = "/" + path
            else:
                hostport, path = None, target
            host = hostport.split(":")[0] if hostport else None

            if host == "api.jio.com" and "network/check" in path:
                tok = forge_netcheck()
                body = json.dumps({"Network": tok, "response": tok, "success": True}).encode()
                conn.sendall(b"HTTP/1.1 200 OK\r\nContent-Type: application/json\r\nContent-Length: " +
                             str(len(body)).encode() + b"\r\nConnection: close\r\n\r\n" + body)
                print(f"[proxy] {self.client_address[0]} {path} -> 200 netcheck token", flush=True)
                return
            if "generate_204" in path:
                conn.sendall(b"HTTP/1.1 204 No Content\r\nContent-Length: 0\r\nConnection: close\r\n\r\n")
                print(f"[proxy] {self.client_address[0]} {path} -> 204", flush=True)
                return
            if host and is_blocked(host):
                conn.sendall(b"HTTP/1.1 204 No Content\r\nContent-Length: 0\r\nConnection: close\r\n\r\n")
                print(f"[block] HTTP {host}{path}", flush=True)
                return
            if not host:
                conn.sendall(b"HTTP/1.1 400 Bad Request\r\n\r\n"); return

            port = int(hostport.rsplit(":", 1)[1]) if ":" in hostport else 80
            up = socket.create_connection((host, port), timeout=15)
            up.settimeout(None)
            req = f"{method} {path} {version}\r\n" + "\r\n".join(headers) + "\r\n\r\n"
            up.sendall(req.encode("latin1", "ignore") + rest)
            while True:
                d = up.recv(65536)
                if not d:
                    break
                conn.sendall(d)
            up.close()
        except Exception as e:
            try:
                conn.sendall(b"HTTP/1.1 502 Bad Gateway\r\nContent-Length: 0\r\n\r\n")
            except Exception:
                pass
            print(f"[proxy] err {type(e).__name__}({e})", flush=True)

class Server(socketserver.ThreadingMixIn, socketserver.TCPServer):
    allow_reuse_address = True
    daemon_threads = True

if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--bind", default="0.0.0.0")
    ap.add_argument("--port", type=int, default=8080)
    a = ap.parse_args()
    with Server((a.bind, a.port), Handler) as srv:
        print(f"[proxy] listening on {a.bind}:{a.port}", flush=True)
        srv.serve_forever()
