const FIREBASE_CONFIG = {
apiKey: "REPLACE_ME",
authDomain: "REPLACE_ME",
projectId: "REPLACE_ME",
storageBucket: "REPLACE_ME",
messagingSenderId: "REPLACE_ME",
appId: "REPLACE_ME"
};


// Initialize Firebase
firebase.initializeApp(FIREBASE_CONFIG);
const auth = firebase.auth();
const db = firebase.firestore();


// UI elements
const authScreen = document.getElementById('auth-screen');
const appShell = document.getElementById('app-shell');
const googleBtn = document.getElementById('google-signin');
const emailBtn = document.getElementById('email-signin');
const signoutBtn = document.getElementById('signout');
const datePicker = document.getElementById('date-picker');
const activityTitle = document.getElementById('activity-title');
const activityCategory = document.getElementById('activity-category');
const activityDuration = document.getElementById('activity-duration');
const addBtn = document.getElementById('add-activity');
const analyseBtn = document.getElementById('analyse');
const remainingEl = document.getElementById('remaining');
const activitiesList = document.getElementById('activities-list');
const noData = document.getElementById('no-data');
const dashboard = document.getElementById('dashboard');
const dashDate = document.getElementById('dash-date');
const totalHours = document.getElementById('total-hours');
const countActivities = document.getElementById('count-activities');
const ctaLog = document.getElementById('cta-log');


let currentUser = null;
let currentDateISO = (new Date()).toISOString().slice(0,10);
let unsubscribeListener = null;
let activitiesCache = [];


// Default pick today's date
datePicker.value = currentDateISO;


// Auth handlers
googleBtn.addEventListener('click', async()=>{
const provider = new firebase.auth.GoogleAuthProvider();
try{ await auth.signInWithPopup(provider); }catch(e){alert(e.message)}
});


emailBtn.addEventListener('click'), ()=>{}
const email = prompt('Email');
const pw = prompt('Password');
if(!email||!pw) return;