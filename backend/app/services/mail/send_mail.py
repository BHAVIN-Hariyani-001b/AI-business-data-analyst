from fastapi_mail import FastMail, MessageSchema, MessageType
from app.core.email import conf


async def send_otp_email(to_email: str, otp: str, expire_minutes: int) -> str:
    message = MessageSchema(
        subject="Your password reset OTP",
        recipients=[to_email],
        body=(
            f"Your OTP is {otp}. It expires in {expire_minutes} minutes.\n"
            "If you did not request this, you can ignore this email."
        ),
        subtype=MessageType.plain,   
    )
    
    await FastMail(conf).send_message(message)