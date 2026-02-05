# The Wild Oasis - Customer Website

![Live Preview](https://img.shields.io/badge/Live-Preview-brightgreen)

> **Live Demo:** [https://wild-oasis-users.netlify.app/](https://wild-oasis-users.netlify.app/)

## 📖 Project Overview

"The Wild Oasis" is a customer-facing website for a small boutique hotel with eight wooden cabins. While the internal hotel management system was built previously for staff use, this project focuses on the **guest experience**.

This application allows potential and actual guests to explore the hotel, view cabin details, and manage their reservations entirely online. It shares the same Supabase database and API as the internal management app, ensuring real-time data synchronization between staff operations and the customer website.

## ✨ Key Features

### 🏨 Hotel & Cabin Exploration
- **About the Hotel:** A dedicated section for guests to learn about The Wild Oasis.
- **Cabin Catalog:** A complete list of all available cabins.
- **Cabin Details:** Individual pages for each cabin, displaying specific information and availability.
- **Filtering:** Guests can filter cabins by maximum guest capacity to find the perfect fit.

### 📅 Reservations & Booking
- **Reservation System:** Guests can select a date range and reserve a cabin directly from the cabin detail page.
- **Payment Handling:** No online payment is required. Reservations are initially set to "unconfirmed," with payment made upon arrival at the property.
- **Real-time Availability:** Users can see which dates are already booked to avoid conflicts.

### 👤 User Accounts & Authentication
- **Guest Authentication:** Users can sign up and log in to access private features.
- **Profile Management:** Guests can create and update their profiles (e.g., national ID, country) to speed up the check-in process.
- **Reservation Management:** A dedicated "Guest Area" where users can view past and future bookings, as well as update or delete existing reservations.

## 🛠️ Tech Stack

This project is built using a modern React-based stack, prioritizing server-side rendering and ease of integration.

* **Framework:** [Next.js](https://nextjs.org/) (Handles routing, SSR, and data fetching).
* **Styling:** [Tailwind CSS](https://tailwindcss.com/) (Utility-first CSS framework).
* **State Management:** React Context API (Used for global UI state management).
* **Backend / Database:** [Supabase](https://supabase.com/) (PostgreSQL database and API, shared with the internal hotel management app).
* **Authentication:** Supabase Auth.

## 📄 Pages Structure

The application is structured around the following key pages:

* `/` - **Homepage**
* `/about` - **About the Hotel**
* `/cabins` - **Cabin Overview** (List of cabins with filters)
* `/cabins/[cabinId]` - **Cabin Details** (Info & Reservation form)
* `/login` - **Login / Sign Up**
* `/account` - **Guest Area** (Parent route for private pages)
    * `/account/profile` - **Update Profile**
    * `/account/reservations` - **Reservation List & Management**

## 🚀 Getting Started

### Prerequisites
* Node.js installed
* A Supabase project set up (reuses the same setup from "The Wild Oasis" internal app).

### Installation

1.  **Clone the repository**
    ```bash
    git clone [https://github.com/your-username/wild-oasis-website.git](https://github.com/your-username/wild-oasis-website.git)
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Set up Environment Variables**
    Create a `.env.local` file and add your Supabase credentials:
    ```env
    NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
    NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
    ```

4.  **Run the development server**
    ```bash
    npm run dev
    ```

5.  **Open the app**
    Visit [http://localhost:3000](http://localhost:3000) in your browser.

---