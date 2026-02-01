const allowedOrigins = [
  "https://www.helpgate.vercel.app",
  "http://localhost:5173",
];

export default function originCheck(req, res, next) {
  const origin = req.headers.origin;
  const referer = req.headers.referer;

  if (
    allowedOrigins.some(o => origin?.startsWith(o)) ||
    allowedOrigins.some(o => referer?.startsWith(o))
  ) {
    return next();
  }

  return res.status(403).json({ message: "Forbidden request source" });
}
