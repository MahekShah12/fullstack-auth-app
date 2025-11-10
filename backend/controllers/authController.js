import User from '../models/User.js'
import generateToken from '../utils/generateToken.js'
import Donation from '../models/Donation.js'

export const signup = async (req, res) => {
  const { email, password } = req.body

  try {
    const userExists = await User.findOne({ email })
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' })
    }

    const user = await User.create({ email, password })

    res.status(201).json({
      _id: user.id,
      email: user.email,
      token: generateToken(user.id),
    })
  } catch (error) {
    res.status(500).json({ message: 'Error creating user' })
  }
}

export const login = async (req, res) => {
  const { email, password } = req.body

  try {
    const user = await User.findOne({ email })

    if (user && (await user.matchPassword(password))) {
      res.json({
        _id: user.id,
        email: user.email,
        token: generateToken(user.id),
      })
    } else {
      res.status(401).json({ message: 'Invalid credentials' })
    }
  } catch (error) {
    res.status(500).json({ message: 'Error logging in user' })
  }
}

export const getDonations = async (req, res) => {
  try {
    const donations = await Donation.find()

    if (!donations.length) {
      return res.json([
        {
          title: 'Child Education Program',
          description: 'Support underprivileged children with education.',
        },
        {
          title: 'Clean Water Initiative',
          description: 'Help provide clean water to rural communities.',
        },
        {
          title: 'Women Empowerment Campaign',
          description: 'Support skill development programs for women.',
        },
      ])
    }

    res.json(donations)
  } catch (error) {
    res.status(500).json({ message: 'Error fetching donations' })
  }
}
