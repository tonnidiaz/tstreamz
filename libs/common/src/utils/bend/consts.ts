import { config } from "dotenv";

config()
export const DEV = process.env.NODE_ENV == "development";
export const OTPBody = (pin: number, msg = "Here is your OTP") => {
    return `<div class="mj-column-per-100 mj-outlook-group-fix" style="font-size:0px;text-align:left;direction:ltr;display:inline-block;vertical-align:top;width:100%;">
                  <table border="0" cellpadding="0" cellspacing="0" role="presentation" style="vertical-align:top;" width="100%">
                    <tbody>
                      <tr>
                        <td align="left" style="font-size:0px;padding:10px 25px;word-break:break-word;">
                          <div style="font-family:Ubuntu, Helvetica, Arial, sans-serif;font-size:13px;line-height:1;text-align:left;color:#000000;">${msg}</div>
                        </td>
                      </tr>
                      <tr>
                        <td align="left" style="font-size:0px;padding:10px 25px;word-break:break-word;">
                          <div style="font-family:Ubuntu, Helvetica, Arial, sans-serif;font-size:25px;font-weight:600;letter-spacing:2px;line-height:1;text-align:left;color:#000000;">
                            <div style="background-color: rgba(76,222, 128, .4); width: 150px; padding: 5px;font-family: monospace" class="font-monospace fs-24 fw-6 m-auto">${pin}</div>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>`;
};

export const EMAIL_SKELETON = `
<!doctype html>
<html lang="und" dir="auto" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">

<head>
  <title></title>
  <!--[if !mso]><!-->
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <!--<![endif]-->
  <meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <style type="text/css">
    #outlook a {
      padding: 0;
    }

    body {
      margin: 0;
      padding: 0;
      -webkit-text-size-adjust: 100%;
      -ms-text-size-adjust: 100%;
    }

    table,
    td {
      border-collapse: collapse;
      mso-table-lspace: 0pt;
      mso-table-rspace: 0pt;
    }

    img {
      border: 0;
      height: auto;
      line-height: 100%;
      outline: none;
      text-decoration: none;
      -ms-interpolation-mode: bicubic;
    }

    p {
      display: block;
      margin: 13px 0;
    }

  </style>
  <!--[if mso]>
    <noscript>
    <xml>
    <o:OfficeDocumentSettings>
      <o:AllowPNG/>
      <o:PixelsPerInch>96</o:PixelsPerInch>
    </o:OfficeDocumentSettings>
    </xml>
    </noscript>
    <![endif]-->
  <!--[if lte mso 11]>
    <style type="text/css">
      .mj-outlook-group-fix { width:100% !important; }
    </style>
    <![endif]-->
  <!--[if !mso]><!-->
  <link href="https://fonts.googleapis.com/css?family=Ubuntu:300,400,500,700" rel="stylesheet" type="text/css">
  <style type="text/css">
    @import url(https://fonts.googleapis.com/css?family=Ubuntu:300,400,500,700);

  </style>
  <!--<![endif]-->
  <style type="text/css">
    @media only screen and (min-width:480px) {
      .mj-column-per-100 {
        width: 100% !important;
        max-width: 100%;
      }
    }

  </style>
  <style media="screen and (min-width:480px)">
    .moz-text-html .mj-column-per-100 {
      width: 100% !important;
      max-width: 100%;
    }

  </style>
  <style type="text/css">
    .section {
      background-color: white !important;
      padding: 20px !important;
      max-width: 800px !important;
      margin: 0 auto !important;
      border: 0.336601px solid rgba(19, 18, 18, 0.1) !important;
      border-radius: 7px !important;
      width: 500px
    }

    .text-center * {
      text-align: center !important;
    }

    .tu-mail-body {
      background: #f4f5f7 !important;
      width: 100% !important;
      margin: auto;
      height: 100% !important;
      box-sizing: border-box !important;
      padding: 10px !important;
      padding-top: 50px !important;
    }

    .tu-mail-body p {
      margin: 0 !important;
    }

    .tu-mail-body * {
      font: medium/1.5 Arial, Helvetica, sans-serif !important;
      color: black !important;
    }

    .font-body {
      font: medium/1.5 Arial, Helvetica, sans-serif !important
    }

    @media screen and (max-width: 510px) {
      .section {
        width: calc(100% - 20px);
        padding: 10px !important
      }
    }

    .tu-mail-body h1,
    .tu-mail-body h2,
    .tu-mail-body h3,
    .tu-mail-body h4 {
      font-weight: 600;
      margin: 2.5% !important;
    }

    .tu-mail-body h3,
    .tu-mail-body h1 {
      font-weight: 700 !important;
      font-size: 1.5rem !important;
      line-height: 120% !important;
      color: #17191c !important;
    }

    .tu-mail-body h1 {
      font-size: 1.2rem !important;
    }

    .fw-5 {
      font-weight: 500 !important;
    }

    .fw-6 {
      font-weight: 600 !important;
    }

    .fs-14 {
      font-size: 14px !important;
    }

    .fs-16 {
      font-size: 16px !important;
    }

    .fs-18 {
      font-size: 18px !important;
    }

    .fs-20 {
      font-size: 20px !important;
    }

    .fs-22 {
      font-size: 22px !important;
    }

    .fs-24 {
      font-size: 24px !important;
    }

    .font-monospace {
      font-family: monospace !important
    }

    .m-auto {
      margin: auto !important
    }

    .text-primary {
      color: rgb(76, 222, 128) !important
    }

  </style>
</head>

<body style="word-spacing:normal;background-color:#ffffff;">
  <div class="tu-mail-body" style="background-color:#ffffff;" lang="und" dir="auto">
    <!--[if mso | IE]><table align="center" border="0" cellpadding="0" cellspacing="0" class="text-center-outlook section-outlook" role="presentation" style="width:600px;" width="600" ><tr><td style="line-height:0px;font-size:0px;mso-line-height-rule:exactly;"><![endif]-->
    <div class="text-center section" style="margin:0px auto;max-width:600px;">
      <table align="center" border="0" cellpadding="0" cellspacing="0" role="presentation" style="width:100%;">
        <tbody>
          <tr>
            <td style="direction:ltr;font-size:0px;padding:20px 0;text-align:center;">
              <!--[if mso | IE]><table role="presentation" border="0" cellpadding="0" cellspacing="0"><tr><td class="" style="width:600px;" ><![endif]-->
              <div class="mj-column-per-100 mj-outlook-group-fix" style="font-size:0;line-height:0;text-align:left;display:inline-block;width:100%;direction:ltr;">
                <!--[if mso | IE]><table border="0" cellpadding="0" cellspacing="0" role="presentation" ><tr><td style="vertical-align:top;width:600px;" ><![endif]-->
                <div class="mj-column-per-100 mj-outlook-group-fix" style="font-size:0px;text-align:left;direction:ltr;display:inline-block;vertical-align:top;width:100%;">
                  <table border="0" cellpadding="0" cellspacing="0" role="presentation" style="vertical-align:top;" width="100%">
                    <tbody>
                      <tr>
                        <td align="left" style="font-size:0px;padding:10px 25px;word-break:break-word;">
                          <div style="font-family:Ubuntu, Helvetica, Arial, sans-serif;font-size:13px;line-height:1;text-align:left;color:#000000;">
                            <h1 style="font-size: 22px">{%site%}</h1>
                            <p>Hello {%name%}</p>
                            <h3>{%heading%}</h3>
                            <div class="tu-body">{%body%}</div>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <!--[if mso | IE]></td></tr></table><![endif]-->
              </div>
              <!--[if mso | IE]></td></tr></table><![endif]-->
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <!--[if mso | IE]></td></tr></table><table align="center" border="0" cellpadding="0" cellspacing="0" class="text-center-outlook" role="presentation" style="width:600px;" width="600" ><tr><td style="line-height:0px;font-size:0px;mso-line-height-rule:exactly;"><![endif]-->
    <div class="text-center" style="margin:0px auto;max-width:600px;">
      <table align="center" border="0" cellpadding="0" cellspacing="0" role="presentation" style="width:100%;">
        <tbody>
          <tr>
            <td style="direction:ltr;font-size:0px;padding:20px 0;text-align:center;">
              <!--[if mso | IE]><table role="presentation" border="0" cellpadding="0" cellspacing="0"><tr><td class="" style="vertical-align:top;width:600px;" ><![endif]-->
              <div class="mj-column-per-100 mj-outlook-group-fix" style="font-size:0px;text-align:left;direction:ltr;display:inline-block;vertical-align:top;width:100%;">
                <table border="0" cellpadding="0" cellspacing="0" role="presentation" style="vertical-align:top;" width="100%">
                  <tbody>
                    <tr>
                      <td align="left" style="font-size:0px;padding:10px 25px;word-break:break-word;">
                        <div style="font-family:Ubuntu, Helvetica, Arial, sans-serif;font-size:13px;line-height:1;text-align:left;color:#000000;">
                          <p>For support, please contact us at <a href="mailto:{%email%}" class="text-primary fw-6">{%email%}</a></p>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <!--[if mso | IE]></td></tr></table><![endif]-->
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <!--[if mso | IE]></td></tr></table><![endif]-->
  </div>
</body>

</html>

`
export const defOTPMessage = `<p>Use the OTP below to complete action:</p>`
export const OTPSubject = (pin: number, site: string) => `${pin} is your ${site} verification code`