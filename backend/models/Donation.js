import mongoose from 'mongoose'

const donationSchema = new mongoose.Schema({
  title: String,
  description: String,
  goalAmount: Number,
  collectedAmount: {
    type: Number,
    default: 0,
  },
})

const Donation = mongoose.model('Donation', donationSchema)
export default Donation
