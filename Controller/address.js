import Address from '../models/Address.js'

// +++++++++++
// addAddress
// ++++++++++++
export const addAddress = async (req, res) => {
    try {
        const { address, phone } = req.body

        // Simple validation
        if (!address || !address.trim()) {
            return res.status(400).json({
                message: "Address is required"
            })
        }

        if (!phone || !phone.trim()) {
            return res.status(400).json({
                message: "Phone number is required"
            })
        }

        if (phone.trim().length < 10) {
            return res.status(400).json({
                message: "Please enter a valid phone number"
            })
        }

        await Address.create({
            address: address.trim(),
            phone: phone.trim(),
            user: req.user._id
        })

        return res.status(200).json({
            message: "Address created successfully"
        })

    } catch (error) {
        console.log(error)

        return res.status(500).json({
            message: "Something went wrong"
        })
    }
}

// +++++++++++
// allAddress
// ++++++++++++
export const allAddress = async (req, res) => {
    try {
        const allAddress = await Address.find({ user: req.user._id })
        return res.status(200).json({ allAddress })
    } catch (error) {
        console.log(error)
    }
}

// +++++++++++
// singleAddress
// ++++++++++++

export const singleAddress = async (req, res) => {
    try {
        const address = await Address.findById(req.params.id)
        return res.status(200).json({ address })
    } catch (error) {
        console.log(error)
    }
}

// +++++++++++
// deleteAddress
// ++++++++++++
export const deleteAddress = async (req, res) => {
    try {
        const address = await Address.findOne({
            _id: req.params.id,
            user: req.user._id
        })
        await Address.deleteOne()
        return res.status(200).json({ message:"Address deleted." })
    } catch (error) {
        console.log(error)
    }
}