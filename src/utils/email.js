
import nodemailer from "nodemailer"
import dotenv from "dotenv"
dotenv.config()

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD
  }
})


transporter.verify((error,success)=>{
    if (error){
        console.log("smtp connection error", error)
    }else {
        console.log("smtp connection successful")
    }
})

export const sendWelcomeEmail = async (userEmail, firstName) => {
  try {
    const mailOptions = {
      from: "chopclean.app@gmail.com",
      to: userEmail,
      subject: "You're in — welcome to ChopClean",
      text: `Hi ${firstName}, welcome to ChopClean! Your account is ready. Complete your onboarding questionnaire and we'll build your first personalised weekly meal plan. The ChopClean Team`,
      html: `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Welcome to ChopClean</title>
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,500;1,500&family=DM+Sans:wght@400;500&display=swap" rel="stylesheet"/>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: #F5F2FB; font-family: 'DM Sans', sans-serif; }
    table { border-collapse: collapse; }
    .wrap-td { padding: 40px 16px; }
    .card { background: #ffffff; border-radius: 20px; overflow: hidden; box-shadow: 0 10px 30px rgba(60,45,100,0.10); }
 
    .header-td { background: linear-gradient(120deg, #3B2E5A 0%, #2F6F76 100%); padding: 44px 40px 40px; text-align: center; }
    .kicker { color: rgba(255,255,255,0.75); font-size: 11px; font-weight: 500; letter-spacing: 0.14em; text-transform: uppercase; }
    .headline { font-family: 'Fraunces', serif; font-style: italic; font-weight: 500; color: #ffffff; font-size: 27px; line-height: 1.35; padding: 14px 0 8px; }
    .subline { color: rgba(255,255,255,0.82); font-size: 14px; }
 
    .body-td { padding: 36px 40px 8px; text-align: center; }
    .lede { color: #4A4361; font-size: 14.5px; line-height: 1.7; max-width: 400px; margin: 0 auto; }
 
    .feat-table { width: 100%; margin: 30px 0 8px; }
    .feat-row td { padding: 14px 0; border-top: 1px solid #EDE9F7; text-align: left; }
    .feat-row:first-child td { border-top: none; }
    .feat-icon-td { width: 44px; vertical-align: top; }
    .feat-icon { width: 36px; height: 36px; border-radius: 11px; background: #EDE7FB; text-align: center; line-height: 36px; font-size: 17px; }
    .feat-label { font-size: 14px; font-weight: 500; color: #2C2540; padding-bottom: 2px; }
    .feat-desc { font-size: 12.5px; color: #837AA0; line-height: 1.5; }
 
    .cta-td { padding: 8px 40px 40px; text-align: center; }
    .cta-btn { display: inline-block; background: #2F6F76; color: #ffffff; text-decoration: none; font-size: 14.5px; font-weight: 500; padding: 14px 38px; border-radius: 100px; }
 
    .footer-td { padding: 0 40px 34px; text-align: center; }
    .sign-off { font-size: 13px; color: #837AA0; padding-bottom: 2px; }
    .sign-name { font-size: 13px; font-weight: 500; color: #4A4361; padding-bottom: 16px; }
    .fine-print { font-size: 11.5px; color: #B3A9C6; line-height: 1.6; }
  </style>
</head>
<body>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
    <tr>
      <td class="wrap-td" align="center">
        <table role="presentation" width="520" cellpadding="0" cellspacing="0" class="card">
 
          <tr>
            <td class="header-td">
              <div class="kicker">Account activated</div>
              <div class="headline">Oya, ${firstName}!<br/>Let's chop clean.</div>
              <div class="subline">Your first meal plan is loading (not literally)</div>
            </td>
          </tr>
 
          <tr>
            <td class="body-td">
              <p class="lede">Real Nigerian food that's actually on your side for once. Answer a few quick questions and we'll whip up your first weekly plan.</p>
 
              <table role="presentation" width="100%" class="feat-table">
                <tr class="feat-row">
                  <td class="feat-icon-td"><div class="feat-icon">🍲</div></td>
                  <td>
                    <div class="feat-label">Your week, sorted</div>
                    <div class="feat-desc">Nigerian classics remixed to fit your goals, a new plan lands every week</div>
                  </td>
                </tr>
                <tr class="feat-row">
                  <td class="feat-icon-td"><div class="feat-icon">🤖</div></td>
                  <td>
                    <div class="feat-label">A coach in your pocket</div>
                    <div class="feat-desc">Confused about portions or swaps? Just ask, your coach never gets tired of it</div>
                  </td>
                </tr>
                <tr class="feat-row">
                  <td class="feat-icon-td"><div class="feat-icon">⚖️</div></td>
                  <td>
                    <div class="feat-label">Progress you can see</div>
                    <div class="feat-desc">Log your weight and watch the numbers move, no spreadsheets required</div>
                  </td>
                </tr>
                <tr class="feat-row">
                  <td class="feat-icon-td"><div class="feat-icon">🛒</div></td>
                  <td>
                    <div class="feat-label">Skip the mental math</div>
                    <div class="feat-desc">Your grocery list shows up on its own, before you even think to ask</div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
 
          <tr>
            <td class="cta-td">
              <a href="#" class="cta-btn">Start your onboarding →</a>
            </td>
          </tr>
 
          <tr>
            <td class="footer-td">
              <div class="sign-off">Chop clean,</div>
              <div class="sign-name">The ChopClean Team</div>
              <div class="fine-print">You're getting this because you signed up for ChopClean.<br/>Not you? Just ignore this email.</div>
            </td>
          </tr>
 
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
        `
    }
    await transporter.sendMail(mailOptions)
    console.log("welcome email sent to", userEmail)
  } catch (error) {
    console.log("error sending welcome email", error)
    throw error
  }
}