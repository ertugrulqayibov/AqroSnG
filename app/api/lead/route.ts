

import { Resend } from "resend";
import { NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY || "re_LQzifkN2_FYpSiMnsoCy8rS4pZ9nBgcaF");

export async function POST(req: Request) {
    try {
        const { name, surname, phone, email, role } = await req.json();

        if (!process.env.RESEND_API_KEY) {
            console.error("RESEND_API_KEY is not set");
            return NextResponse.json(
                { error: "Email service not configured" },
                { status: 500 }
            );
        }

        // Send email notification
        const { data, error } = await resend.emails.send({
            from: "AqroSnG <onboarding@resend.dev>",
            to: ["qayibovertugrul@gmail.com"],
            subject: `🌾 Yeni Demo Sorğusu: ${name} ${surname}`,
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
                    <h1 style="color: #3D6B63; border-bottom: 2px solid #79B8B2; padding-bottom: 10px;">
                        🌾 Yeni Demo Sorğusu
                    </h1>
                    
                    <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
                        <h2 style="color: #333; margin-top: 0;">Əlaqə Məlumatları:</h2>
                        <table style="width: 100%; border-collapse: collapse;">
                            <tr>
                                <td style="padding: 8px 0; font-weight: bold; width: 120px;">Ad:</td>
                                <td style="padding: 8px 0;">${name}</td>
                            </tr>
                            <tr>
                                <td style="padding: 8px 0; font-weight: bold;">Soyad:</td>
                                <td style="padding: 8px 0;">${surname}</td>
                            </tr>
                            <tr>
                                <td style="padding: 8px 0; font-weight: bold;">Telefon:</td>
                                <td style="padding: 8px 0;"><a href="tel:${phone}" style="color: #3D6B63;">${phone}</a></td>
                            </tr>
                            <tr>
                                <td style="padding: 8px 0; font-weight: bold;">E-poçt:</td>
                                <td style="padding: 8px 0;">${email || "Qeyd edilməyib"}</td>
                            </tr>
                            <tr>
                                <td style="padding: 8px 0; font-weight: bold;">Rol:</td>
                                <td style="padding: 8px 0;">${role}</td>
                            </tr>
                        </table>
                    </div>
                    
                    <p style="color: #666; font-size: 12px; margin-top: 20px;">
                        Bu mesaj AqroSnG veb saytındakı demo sorğu formasından göndərilmişdir.
                    </p>
                </div>
            `,
        });

        if (error) {
            console.error("Resend Error:", error);
            return NextResponse.json(
                { error: "Failed to send email" },
                { status: 500 }
            );
        }

        return NextResponse.json({ success: true, id: data?.id });
    } catch (error) {
        console.error("Lead API Error:", error);
        return NextResponse.json(
            { error: "Failed to process request" },
            { status: 500 }
        );
    }
}
