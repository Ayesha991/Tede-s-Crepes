import nodemailer from 'nodemailer'

export default defineEventHandler(async (event) => {
  const body = await readBody<{ name?: string; email?: string; message?: string }>(event)
  const name = body?.name?.trim()
  const email = body?.email?.trim()
  const message = body?.message?.trim()

  if (!name || !message) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Name and message are required.'
    })
  }

  const config = useRuntimeConfig()
  if (!config.smtpHost || !config.smtpPass) {
    throw createError({
      statusCode: 500,
      statusMessage: 'SMTP is not configured on the server.'
    })
  }

  const port = Number(config.smtpPort || 465)
  const transporter = nodemailer.createTransport({
    host: config.smtpHost,
    port,
    secure: port === 465,
    auth: {
      user: config.smtpUser,
      pass: config.smtpPass
    }
  })

  await transporter.sendMail({
    from: `"Teddy’s Crepes Website" <${config.smtpUser}>`,
    to: 'hello@teddyscrepes.ae',
    replyTo: email || undefined,
    subject: `New Contact Message from ${name}`,
    text: `Name: ${name}\nEmail: ${email || 'N/A'}\n\nMessage:\n${message}`
  })

  return { ok: true }
})
