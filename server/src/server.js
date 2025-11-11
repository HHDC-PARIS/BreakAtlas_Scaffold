const express = require('express');
const cors = require('cors');
const bodyParser = require('express').json;
const session = require('express-session');
const passport = require('passport');

const authRoutes = require('./routes/auth');
const listingsRoutes = require('./routes/listings');
const rsvpsRoutes = require('./routes/rsvps');

const app = express();
app.use(cors({ origin: true, credentials: true }));
app.use(bodyParser());
app.use(session({ secret: process.env.SESSION_SECRET || 'dev', resave: false, saveUninitialized: true }));
app.use(passport.initialize());
app.use(passport.session());

app.use('/api/auth', authRoutes);
app.use('/api/listings', listingsRoutes);
app.use('/api/rsvps', rsvpsRoutes);

// static uploads
const path = require('path');
app.use('/uploads', express.static(path.join(__dirname, '..', '..', 'uploads')));

const PORT = process.env.PORT || 4000;
app.listen(PORT, ()=> console.log('Server listening on', PORT));
