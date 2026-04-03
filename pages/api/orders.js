export default function handler(req, res) {
  if (req.method === 'POST') {
    const order = req.body
    return res.status(201).json({ message: 'Order received', order })
  }

  res.status(200).json({ message: 'Order API is running' })
}
