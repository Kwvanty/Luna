"""Луна · письма с кодами.

Проверка, что почта настоящая, идёт в два шага:
1) у домена есть почтовый сервер (MX-запись в DNS);
2) человек получил письмо и ввёл код — только так можно точно знать,
   что ящик существует и принадлежит ему.
"""
import re
import smtplib
import socket
import ssl
from email.message import EmailMessage

import config

EMAIL_RE = re.compile(r"^[A-Za-z0-9._%+\-]{1,64}@[A-Za-z0-9.\-]{1,190}\.[A-Za-z]{2,24}$")


def normalize(email):
    return (email or "").strip().lower()


def domain_has_mail(domain):
    try:
        import dns.resolver  # dnspython
        try:
            ans = dns.resolver.resolve(domain, "MX", lifetime=5)
            return any(str(r.exchange).strip(".") for r in ans)
        except (dns.resolver.NoAnswer, dns.resolver.NXDOMAIN, dns.resolver.NoNameservers):
            return False
        except dns.exception.Timeout:
            return True  # DNS не ответил — не наказываем человека, письмо всё равно проверит
    except ImportError:
        try:
            socket.getaddrinfo(domain, 25)
            return True
        except socket.gaierror:
            return False


def check_email(email):
    if not EMAIL_RE.match(email) or ".." in email:
        return "Похоже, в адресе почты ошибка"
    if config.MX_CHECK and not domain_has_mail(email.split("@", 1)[1]):
        return "Такой почты не существует: у домена нет почтового сервера"
    return None


def send_code(email, code, purpose):
    title = "Код для регистрации в Луне" if purpose == "reg" else "Код для входа в Луну"
    text = (f"{title}: {code}\n\nКод действует 10 минут. Никому его не сообщайте — "
            "сотрудники Луны никогда его не спрашивают.\n\nЕсли это были не вы, просто удалите письмо.")
    if config.DEV_CONSOLE_CODES:
        print(f"\n[ЛУНА · почта не настроена] {title} для {email}: {code}\n", flush=True)
        return True
    msg = EmailMessage()
    msg["Subject"] = title
    msg["From"] = config.MAIL_FROM
    msg["To"] = email
    msg.set_content(text)
    msg.add_alternative(
        f"""<div style="font-family:Arial,sans-serif;max-width:420px;margin:auto;padding:24px;border-radius:16px;background:#1f1d2b;color:#fff">
<h2 style="margin:0 0 8px">🌙 Луна</h2><p style="color:#cfcae8">{title}</p>
<div style="font-size:34px;letter-spacing:10px;font-weight:bold;padding:16px 0">{code}</div>
<p style="color:#9b96b8;font-size:13px">Код действует 10 минут. Никому его не сообщайте.<br>Если это были не вы — просто удалите письмо.</p></div>""",
        subtype="html")
    ctx = ssl.create_default_context()
    try:
        if config.SMTP_SSL:
            with smtplib.SMTP_SSL(config.SMTP_HOST, config.SMTP_PORT, context=ctx, timeout=15) as s:
                if config.SMTP_USER:
                    s.login(config.SMTP_USER, config.SMTP_PASS)
                s.send_message(msg)
        else:
            with smtplib.SMTP(config.SMTP_HOST, config.SMTP_PORT, timeout=15) as s:
                s.starttls(context=ctx)
                if config.SMTP_USER:
                    s.login(config.SMTP_USER, config.SMTP_PASS)
                s.send_message(msg)
        return True
    except (smtplib.SMTPException, OSError) as e:
        print("[ЛУНА] не удалось отправить письмо:", e, flush=True)
        return False
