Ramadan App - Product Requirements Document (PRD)
1. Executive Summary
App Overview
A comprehensive Ramadan companion app designed to help Muslims observe Ramadan with prayer times, fasting schedules, alarms, and productivity tools.
Vision Statement
"The best Ramadan app in the world" - providing Muslims with an all-in-one solution for managing their spiritual and daily activities during the holy month of Ramadan.

2. Technical Stack
Frontend

Framework: React Native (Expo)
Primary Color: Green (Islamic theme)
Platform: iOS & Android (cross-platform)

Backend

Runtime: Node.js
Framework: Express.js
Database: MongoDB
Storage: Backend-based file storage management

Authentication

Provider: Clerk Auth
Methods:

Email
Google OAuth
Facebook OAuth
GitHub OAuth



Content Type

Muslim-focused content and features


3. App Flow & User Journey
Launch App → Splash Screen → Authentication → Home Screen → Main Features
3.1 Splash Screen

Display: App logo
Logo URL: https://lh3.googleusercontent.com/gg-dl/AOI_d_9UYb-_6GGnSkvLaXtxo9WdFW1HEkXpqI2Bk6QOG4P-GaGn-SiwaQEUOSyQWgaEonuJHC8NM0BnrXRejB6CBWmEtXVuiKLEIXwDBlBEi9Y0RH5uwJEtAbyDL_dNAjBAaaHol9e__J61iAv2TOQCkQqKzBJEUI0liV7cGfG-sV1Y2Ql4HQ=s1024-rj
Duration: 2-3 seconds
Transition: Fade to authentication screen

3.2 Authentication Screen

Provider: Clerk Authentication
Options:

Email & Password
Google Sign-In
Facebook Sign-In
GitHub Sign-In


First-time users: Create account flow
Returning users: Direct login
Post-authentication: Navigate to Home Screen


4. Main Navigation Structure
After successful authentication, users access:
┌─────────────────────────────────────┐
│  Bottom Navigation / Tab Bar        │
├─────────────────────────────────────┤
│  1. Home                            │
│  2. ALL (Main Features)             │
│  3. Alarm                           │
│  4. List                            │
│  5. Setting                         │
└─────────────────────────────────────┘

5. Screen-by-Screen Requirements
5.1 HOME SCREEN
Layout Components
5.1.1 Header Section

Live Clock: Real-time India timezone (IST)
Format: Digital 12-hour or 24-hour format (user preference)
Auto-update: Every second

5.1.2 Hero Message

Text: "This is the best Ramadan app in the world"
Styling:

Center-aligned
Elegant typography
Green accent color



5.1.3 Islamic Images Gallery

Count: 5 Muslim-themed images
Layout: Horizontal scrollable carousel or grid
Images: Islamic architecture, mosques, Kaaba, etc.
Source: To be provided by development team


5.2 ALL SCREEN (Main Features Hub)
This screen contains 4 main feature buttons:
5.2.1 Button 1: DATE (Prayer Timetable)
Header
بِسْمِ ٱللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ
Ramadan Prayer Times / Timetable for 2026 in Mumbai, India
Prayer Times Table
Complete 30-day Ramadan schedule with the following columns:
DateFajrSunriseDhuhrAsrMaghribIshaFirst ThirdLast Third
Full Data (Feb 18 - Mar 20, 2026):
18 Feb 2026: 05:52, 07:05, 12:52, 16:11, 18:40, 19:49, 22:48, 02:57
19 Feb 2026: 05:51, 07:05, 12:52, 16:11, 18:40, 19:49, 22:48, 02:56
20 Feb 2026: 05:51, 07:04, 12:52, 16:11, 18:41, 19:50, 22:48, 02:56
21 Feb 2026: 05:50, 07:03, 12:52, 16:11, 18:41, 19:50, 22:48, 02:56
22 Feb 2026: 05:49, 07:03, 12:52, 16:11, 18:41, 19:50, 22:48, 02:56
23 Feb 2026: 05:49, 07:02, 12:52, 16:11, 18:42, 19:51, 22:49, 02:55
24 Feb 2026: 05:48, 07:01, 12:52, 16:11, 18:42, 19:51, 22:49, 02:55
25 Feb 2026: 05:48, 07:01, 12:51, 16:11, 18:42, 19:51, 22:49, 02:55
26 Feb 2026: 05:47, 07:00, 12:51, 16:12, 18:43, 19:52, 22:49, 02:54
27 Feb 2026: 05:46, 06:59, 12:51, 16:12, 18:43, 19:52, 22:49, 02:54
28 Feb 2026: 05:46, 06:59, 12:51, 16:12, 18:44, 19:52, 22:49, 02:54
01 Mar 2026: 05:45, 06:58, 12:51, 16:12, 18:44, 19:53, 22:49, 02:53
02 Mar 2026: 05:44, 06:57, 12:51, 16:12, 18:44, 19:53, 22:49, 02:53
03 Mar 2026: 05:44, 06:56, 12:50, 16:11, 18:45, 19:53, 22:49, 02:53
04 Mar 2026: 05:43, 06:56, 12:50, 16:11, 18:45, 19:53, 22:48, 02:52
05 Mar 2026: 05:42, 06:55, 12:50, 16:11, 18:45, 19:54, 22:48, 02:52
06 Mar 2026: 05:41, 06:54, 12:50, 16:11, 18:46, 19:54, 22:48, 02:51
07 Mar 2026: 05:41, 06:53, 12:49, 16:11, 18:46, 19:54, 22:48, 02:51
08 Mar 2026: 05:40, 06:53, 12:49, 16:11, 18:46, 19:55, 22:48, 02:50
09 Mar 2026: 05:39, 06:52, 12:49, 16:11, 18:46, 19:55, 22:48, 02:50
10 Mar 2026: 05:38, 06:51, 12:49, 16:11, 18:47, 19:55, 22:48, 02:50
11 Mar 2026: 05:38, 06:50, 12:48, 16:11, 18:47, 19:55, 22:48, 02:49
12 Mar 2026: 05:37, 06:49, 12:48, 16:10, 18:47, 19:56, 22:48, 02:49
13 Mar 2026: 05:36, 06:49, 12:48, 16:10, 18:48, 19:56, 22:48, 02:48
14 Mar 2026: 05:35, 06:48, 12:48, 16:10, 18:48, 19:56, 22:48, 02:48
15 Mar 2026: 05:34, 06:47, 12:47, 16:10, 18:48, 19:57, 22:48, 02:47
16 Mar 2026: 05:33, 06:46, 12:47, 16:10, 18:48, 19:57, 22:48, 02:47
17 Mar 2026: 05:33, 06:45, 12:47, 16:09, 18:49, 19:57, 22:48, 02:46
18 Mar 2026: 05:32, 06:44, 12:47, 16:09, 18:49, 19:57, 22:47, 02:46
19 Mar 2026: 05:31, 06:44, 12:46, 16:09, 18:49, 19:58, 22:47, 02:45
Features:

Scrollable table view
All times in IST (India Standard Time)
Highlight current day
Easy-to-read formatting


5.2.2 Button 2: NAMAZE (Prayer Times)
Current Day Prayer Schedule
Display format:
Fajr      5:55 AM
Zuhr      12:52 PM    [Next in 1h 21m]
Asr       4:58 PM
Maghrib   6:34 PM
Isha      7:49 PM
Features:

Highlight next upcoming prayer
Show countdown timer to next prayer
All times based on current date from main timetable
Auto-update based on device time


5.2.3 Button 3: AZAN (Call to Prayer Notifications)
Prayer Alert System
Scheduled Alerts:
Fajr      5:55 AM
Zuhr      12:52 PM
Asr       4:58 PM
Maghrib   6:34 PM
Isha      7:49 PM
Alert Behavior:

Trigger: Automatic at each prayer time
Sound: Azan audio from specified URL

Primary: https://youtu.be/3HQZYF9pQho
Alternative: (same URL - backup source)


Duration: Full Azan completion
Notification: Push notification + in-app alert
User Control:

Enable/disable per prayer
Snooze functionality
Custom volume control



Technical Requirements:

Background audio playback
Wake device if screen is off
Handle notification permissions
Offline audio caching


5.2.4 Button 4: ROZA TIME (Fasting Schedule)
30-Day Sehri & Iftar Timetable
DaySehriIftarDate105:50 AM6:41 PM19 Feb 2026205:49 AM6:41 PM20 Feb 2026305:48 AM6:42 PM21 Feb 2026405:48 AM6:42 PM22 Feb 2026505:47 AM6:42 PM23 Feb 2026605:47 AM6:43 PM24 Feb 2026705:46 AM6:43 PM25 Feb 2026805:45 AM6:43 PM26 Feb 2026905:45 AM6:44 PM27 Feb 20261005:44 AM6:44 PM28 Feb 20261105:43 AM6:44 PM01 Mar 20261205:43 AM6:45 PM02 Mar 20261305:42 AM6:45 PM03 Mar 20261405:41 AM6:45 PM04 Mar 20261505:41 AM6:46 PM05 Mar 20261605:40 AM6:46 PM06 Mar 20261705:39 AM6:46 PM07 Mar 20261805:38 AM6:47 PM08 Mar 20261905:38 AM6:47 PM09 Mar 20262005:37 AM6:47 PM10 Mar 20262105:36 AM6:48 PM11 Mar 20262205:35 AM6:48 PM12 Mar 20262305:34 AM6:48 PM13 Mar 20262405:34 AM6:48 PM14 Mar 20262505:33 AM6:49 PM15 Mar 20262605:32 AM6:49 PM16 Mar 20262705:31 AM6:49 PM17 Mar 20262805:30 AM6:49 PM18 Mar 20262905:29 AM6:50 PM19 Mar 20263005:29 AM6:50 PM20 Mar 2026
Features:

Highlight today's row
Countdown to Sehri and Iftar
Quick reminder notifications
Share schedule capability


5.3 ALARM SCREEN
Alarm Creation Flow
Step 1: Alarm Form
User fills out a form with the following fields:
┌─────────────────────────────────┐
│  Create New Alarm               │
├─────────────────────────────────┤
│  Time: [HH:MM] [AM/PM]         │
│  Date: [DD/MM/YYYY]            │
│  Alarm Ringtone Duration:       │
│    [Number] minutes             │
│                                 │
│  [Submit Button]                │
└─────────────────────────────────┘
Form Fields:

Time: Time picker (12-hour format with AM/PM)
Date: Date picker (calendar view)
Alarm Ringtone Duration: Number input (in minutes)

Step 2: Alarm Confirmation
After submitting:

Display confirmation message
Show alarm in alarm list
Activate alarm for specified date and time

Alarm List View
┌─────────────────────────────────┐
│  My Alarms                      │
├─────────────────────────────────┤
│  🔔 6:00 AM - Feb 19, 2026      │
│     Duration: 5 minutes          │
│     [Edit] [Delete] [Toggle]    │
│                                 │
│  🔔 5:50 AM - Feb 20, 2026      │
│     Duration: 3 minutes          │
│     [Edit] [Delete] [Toggle]    │
└─────────────────────────────────┘
Alarm Features:

Toggle on/off without deleting
Edit existing alarms
Delete alarms
Repeat/recurring alarm options
Custom ringtone selection

Technical Requirements:

Background alarm scheduling
Persist alarms in database
Handle app closed/killed state
Wake device functionality
Notification permissions


5.4 LIST SCREEN
Two-tab interface for organization:
Tab 1: LIST (Information Lists)
Purpose: Store general information, notes, references
Features:

Create new list items
Add title and description
Organize by categories (optional)
Search functionality
Sort by date created/modified

UI Layout:
┌─────────────────────────────────┐
│  Lists                 [+ New]  │
├─────────────────────────────────┤
│  📝 Ramadan Dua List            │
│     5 items                      │
│     [Edit] [Delete]             │
│                                 │
│  📝 Quran Reading Schedule      │
│     10 items                     │
│     [Edit] [Delete]             │
└─────────────────────────────────┘
Tab 2: TODO (Task Management)
Purpose: Track tasks and to-dos
Features:

Create tasks with checkboxes
Mark complete/incomplete
Priority levels (High/Medium/Low)
Due dates
Search and filter

UI Layout:
┌─────────────────────────────────┐
│  To-Do                 [+ New]  │
├─────────────────────────────────┤
│  ☐ Read Quran - Surah 2         │
│     Due: Today                   │
│     [Edit] [Delete]             │
│                                 │
│  ☑ Complete Taraweeh prayer     │
│     Completed                    │
│     [Edit] [Delete]             │
└─────────────────────────────────┘
Storage Specification

Storage Type: Local Storage (AsyncStorage for React Native)
Data Persistence: All lists and todos stored locally on device
Backup: Optional cloud sync (future enhancement)

CRUD Operations
Both List and Todo items support:

Create: Add new items
Read: View all items
Update: Edit existing items
Delete: Remove items with confirmation

Edit Functionality:

Tap item to edit
In-line editing or modal form
Save changes button
Cancel option

Delete Functionality:

Swipe-to-delete gesture
Confirmation dialog
Permanent deletion from local storage


5.5 SETTING SCREEN
Setting Options
1. Profile Edit
┌─────────────────────────────────┐
│  Profile                        │
├─────────────────────────────────┤
│  [Avatar/Photo]                 │
│                                 │
│  Name: [Input field]            │
│  Email: [Display only]          │
│  Location: [Input field]        │
│                                 │
│  [Save Changes]                 │
└─────────────────────────────────┘
Editable Fields:

Profile photo/avatar
Display name
Location (for prayer time adjustments)
Phone number (optional)

Non-editable:

Email (linked to auth provider)
User ID

2. Dark Mode / Light Mode Toggle
┌─────────────────────────────────┐
│  Appearance                     │
├─────────────────────────────────┤
│  Theme Mode                     │
│  Light ⚪─────⚫ Dark           │
│                                 │
│  Auto (Follow System) [ ]       │
└─────────────────────────────────┘
Options:

Light Mode
Dark Mode
Auto (follow system settings)

Behavior:

Instant theme switching
Persist preference in storage
Apply to all screens

3. Notification Settings
┌─────────────────────────────────┐
│  Notifications                  │
├─────────────────────────────────┤
│  Prayer Time Alerts      [ON]   │
│  Alarm Notifications     [ON]   │
│  Fasting Reminders       [ON]   │
│  App Updates             [OFF]  │
└─────────────────────────────────┘
Toggle Options:

Master notification toggle (ON/OFF)
Individual notification categories
Sound/Vibration preferences
Do Not Disturb schedule

Additional Settings (Optional)

Language selection
Prayer calculation method
Time format (12h/24h)
App version info
Privacy policy
Terms of service
Logout button
Delete account


6. Data Architecture
6.1 Database Schema (MongoDB)
Users Collection
javascript{
  _id: ObjectId,
  clerkUserId: String,
  email: String,
  name: String,
  profilePhoto: String,
  location: String,
  phoneNumber: String,
  preferences: {
    theme: String, // 'light' | 'dark' | 'auto'
    notifications: Boolean,
    prayerAlerts: Boolean,
    language: String
  },
  createdAt: Date,
  updatedAt: Date
}
Alarms Collection
javascript{
  _id: ObjectId,
  userId: ObjectId,
  time: String, // "HH:MM AM/PM"
  date: Date,
  duration: Number, // minutes
  isActive: Boolean,
  ringtone: String,
  repeat: String, // 'none' | 'daily' | 'weekdays' | 'weekends' | 'custom'
  createdAt: Date,
  updatedAt: Date
}
Lists Collection
javascript{
  _id: ObjectId,
  userId: ObjectId,
  title: String,
  description: String,
  items: Array,
  category: String,
  createdAt: Date,
  updatedAt: Date
}
Todos Collection
javascript{
  _id: ObjectId,
  userId: ObjectId,
  task: String,
  isCompleted: Boolean,
  priority: String, // 'high' | 'medium' | 'low'
  dueDate: Date,
  createdAt: Date,
  updatedAt: Date
}
Prayer Times Collection (Static/Reference Data)
javascript{
  _id: ObjectId,
  year: Number, // 2026
  location: String, // "Mumbai, India"
  timezone: String, // "IST"
  schedule: [
    {
      date: Date,
      day: Number,
      fajr: String,
      sunrise: String,
      dhuhr: String,
      asr: String,
      maghrib: String,
      isha: String,
      firstThird: String,
      lastThird: String,
      sehri: String,
      iftar: String
    }
  ]
}
6.2 Local Storage (AsyncStorage)
Stored locally on device:

User preferences (theme, notifications)
Cached prayer times
Lists data (with cloud backup)
Todos data (with cloud backup)
Offline data for better performance


7. API Endpoints
7.1 Authentication (Clerk)

Handled by Clerk SDK
No custom auth endpoints needed

7.2 User Management
POST   /api/users              - Create user profile
GET    /api/users/:id          - Get user profile
PUT    /api/users/:id          - Update user profile
DELETE /api/users/:id          - Delete user account
7.3 Alarms
POST   /api/alarms             - Create alarm
GET    /api/alarms             - Get all user alarms
GET    /api/alarms/:id         - Get specific alarm
PUT    /api/alarms/:id         - Update alarm
DELETE /api/alarms/:id         - Delete alarm
PATCH  /api/alarms/:id/toggle  - Toggle alarm on/off
7.4 Lists
POST   /api/lists              - Create list
GET    /api/lists              - Get all user lists
GET    /api/lists/:id          - Get specific list
PUT    /api/lists/:id          - Update list
DELETE /api/lists/:id          - Delete list
7.5 Todos
POST   /api/todos              - Create todo
GET    /api/todos              - Get all user todos
GET    /api/todos/:id          - Get specific todo
PUT    /api/todos/:id          - Update todo
DELETE /api/todos/:id          - Delete todo
PATCH  /api/todos/:id/complete - Mark todo complete/incomplete
7.6 Prayer Times
GET    /api/prayer-times?location=Mumbai&year=2026  - Get prayer schedule
GET    /api/prayer-times/current                    - Get today's prayer times

8. Features & Functionality Summary
Core Features ✅

✅ Clerk Authentication (Email, Google, Facebook, GitHub)
✅ Prayer Times (Complete Ramadan schedule)
✅ Azan Notifications (Automated prayer calls)
✅ Fasting Schedule (Sehri & Iftar times)
✅ Custom Alarms with ringtone duration
✅ List Management (CRUD operations)
✅ Todo Management (CRUD operations)
✅ Profile Management
✅ Dark/Light Mode
✅ Notification Controls

User Experience Features

Real-time IST clock on home screen
Islamic imagery and content
Arabic text support (Bismillah)
Countdown timers for prayers
Next prayer highlighting
Current day highlighting in schedules
Smooth navigation between screens
Responsive design

Technical Features

Backend storage with MongoDB
Local storage with AsyncStorage
Background notifications
Audio playback for Azan
Offline capability
Cross-platform (iOS & Android)
Cloud sync for data


9. UI/UX Design Guidelines
Color Scheme

Primary: Green (Islamic theme)
Secondary: White/Off-white
Accent: Gold/Yellow (for highlights)
Dark Mode: Dark green/black backgrounds
Text: High contrast for readability

Typography

Arabic Text: Traditional Arabic fonts
English Text: Clean, modern sans-serif
Time Display: Large, bold, easily readable
Headers: Medium weight, clear hierarchy

Iconography

Islamic symbols (Crescent, Star, Mosque)
Standard UI icons (Edit, Delete, Settings)
Prayer symbols
Notification bells
List/Todo checkboxes

Layout Principles

Clean, uncluttered interfaces
Generous white space
Card-based design for content
Bottom navigation for main sections
Floating action buttons for quick actions


10. Technical Requirements
Mobile App (React Native - Expo)
Dependencies
json{
  "expo": "~50.0.0",
  "@clerk/expo": "latest",
  "react-navigation": "latest",
  "axios": "latest",
  "@react-native-async-storage/async-storage": "latest",
  "expo-notifications": "latest",
  "expo-av": "latest",
  "react-native-paper": "latest",
  "date-fns": "latest"
}
Permissions Required

Notifications
Audio playback
Storage access
Network access
Background tasks

Backend (Node.js + Express)
Dependencies
json{
  "express": "latest",
  "mongoose": "latest",
  "@clerk/express": "latest",
  "cors": "latest",
  "dotenv": "latest",
  "node-cron": "latest"
}
Environment Variables
PORT=3000
MONGODB_URI=mongodb://...
CLERK_PUBLISHABLE_KEY=pk_...
CLERK_SECRET_KEY=sk_...
NODE_ENV=production

11. Development Phases
Phase 1: Foundation (Week 1-2)

Set up React Native Expo project
Implement Clerk authentication
Create basic navigation structure
Set up MongoDB and Express backend
Design UI mockups

Phase 2: Core Features (Week 3-4)

Develop Home Screen with live clock
Implement ALL Screen with 4 buttons
Build Prayer Times display
Create Fasting Schedule view
Set up static data for prayer times

Phase 3: Notifications & Alarms (Week 5-6)

Implement Azan notification system
Build Alarm creation and management
Set up background notifications
Integrate audio playback for Azan
Test notification permissions

Phase 4: Productivity Features (Week 7-8)

Develop List management (CRUD)
Build Todo management (CRUD)
Implement local storage
Add search and filter functionality
Create edit/delete interfaces

Phase 5: Settings & Profile (Week 9)

Build Settings screen
Implement profile editing
Add dark/light mode toggle
Create notification preferences
Test theme switching

Phase 6: Polish & Testing (Week 10-11)

UI/UX refinements
Performance optimization
Bug fixing
User testing
Cross-platform testing (iOS & Android)

Phase 7: Launch Preparation (Week 12)

App store assets (screenshots, descriptions)
Privacy policy and terms
Beta testing
Final QA
Submit to App Store and Google Play


12. Success Metrics
User Engagement

Daily active users (DAU)
Session duration
Feature usage rates
Alarm creation rate
List/Todo completion rate

Technical Performance

App load time < 2 seconds
Crash-free rate > 99%
Notification delivery rate > 95%
API response time < 500ms
Offline functionality uptime

User Satisfaction

App store rating > 4.5 stars
User retention rate > 60% (30 days)
Net Promoter Score (NPS) > 50
User feedback and reviews


13. Future Enhancements
Version 1.1

Quran reading feature
Hadith of the day
Qibla direction compass
Multiple location support
Custom prayer calculation methods

Version 1.2

Social features (share schedules)
Community prayers/events
Sadaqah/donation tracking
Islamic calendar integration
Multiple language support (Urdu, Arabic)

Version 1.3

Taraweeh tracking
Ramadan journal
Good deeds tracker
Zakat calculator
Push notification scheduling improvements


14. Security & Privacy
Data Protection

Encrypted data transmission (HTTPS/SSL)
Secure authentication via Clerk
User data privacy compliance (GDPR)
No sharing of personal information
Secure storage of sensitive data

Permissions

Request only necessary permissions
Explain why permissions are needed
Allow users to revoke permissions
Function gracefully without optional permissions


15. Support & Maintenance
Documentation

User guide/help section
FAQ page
Video tutorials
Contact support option

Updates

Regular bug fixes
Prayer time updates yearly
Feature enhancements
Security patches
OS compatibility updates

User Support

In-app feedback form
Email support
Social media channels
Bug reporting system


16. Conclusion
This Ramadan app aims to be a comprehensive companion for Muslims during the holy month and beyond. With its focus on prayer times, fasting schedules, productivity tools, and spiritual content, it provides users with everything they need to observe Ramadan meaningfully.
Project Goal: Create the best Ramadan app in the world by combining accurate Islamic content, user-friendly design, and powerful productivity features.

Appendix A: Glossary

Fajr: Dawn prayer (first prayer of the day)
Dhuhr: Noon prayer
Asr: Afternoon prayer
Maghrib: Sunset prayer
Isha: Night prayer
Sehri: Pre-dawn meal before fasting
Iftar: Breaking fast at sunset
Azan: Call to prayer
Ramadan: Islamic holy month of fasting
IST: India Standard Time