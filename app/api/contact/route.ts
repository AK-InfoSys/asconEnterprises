// app/api/contact/route.ts
import { NextResponse } from "next/server"
import nodemailer from "nodemailer"

export async function POST(req: Request) {
    try {
        const { name, email, phone, message } = await req.json()

        // Configure transporter with environment variables (safe!)
        const transporter = nodemailer.createTransport({
            service: "gmail", // or use "smtp" for custom email providers
            auth: {
                user: process.env.EMAIL_USER, // your email
                pass: process.env.EMAIL_PASS, // app password (not your main password)
            },
        })

        await transporter.sendMail({
            from: `"Ascon Enterprises" <${process.env.EMAIL_USER}>`,
            to: process.env.RECEIVER_EMAIL, // your receiving email
            subject: "New Contact Form Submission",
            text: `
        You have a new contact form submission:
        Name: ${name}
        Email: ${email}
        Phone: ${phone}
        Message: ${message}
      `,
            html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Message:</strong><br/>${message}</p>
      `,
        })

        return NextResponse.json({ success: true, message: "Email sent successfully!" })
    } catch (error) {
        console.error("Error sending email:", error)
        return NextResponse.json({ success: false, message: "Failed to send email" }, { status: 500 })
    }
}
