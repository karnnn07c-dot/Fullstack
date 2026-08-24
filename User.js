const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

// User Schema
const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },

        password: {
            type: String,
            required: true,
            minlength: 6
        },

        role: {
            type: String,
            enum: ["admin", "student"],
            default: "student"
        }
    },
    {
        timestamps: true
    }
);


// ================= PASSWORD HASH =================

userSchema.pre("save", async function () {

    // Password already hashed असल्यास पुन्हा hash करू नये
    if (!this.isModified("password")) {
        return;
    }

    const salt = await bcrypt.genSalt(10);

    this.password = await bcrypt.hash(this.password, salt);
});


// ================= PASSWORD COMPARE =================

userSchema.methods.comparePassword = async function (enteredPassword) {
    return await bcrypt.compare(
        enteredPassword,
        this.password
    );
};


// Create Model
const User = mongoose.model("User", userSchema);

module.exports = User;