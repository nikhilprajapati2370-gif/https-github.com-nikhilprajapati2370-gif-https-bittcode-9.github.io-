// Razorpay integration placeholder
# The UPI Id should be configured in your Razorpay account payouts (we have: 9628588146-2@ybl)
const RAZORPAY_KEY = "YOUR_RAZORPAY_KEY_ID"; // replace with your key_id
function enroll(courseId, amount){
    if(!firebase.auth().currentUser){
        alert("Please login as a student to enroll.");
        window.location.href = "login.html";
        return;
    }
    var options = {
        "key": RAZORPAY_KEY,
        "amount": amount*100,
        "currency": "INR",
        "name": "Coding Tuition",
        "description": "Course Enrollment",
        "handler": function(response){
            firebase.firestore().collection("payments").add({
                studentID: firebase.auth().currentUser.uid,
                courseID: courseId,
                amount: amount,
                status: "success",
                razorpay_payment_id: response.razorpay_payment_id || ""
            });
            alert("Payment Successful!");
            window.location.href = "dashboard-student.html";
        }
    };
    var rzp = new Razorpay(options);
    rzp.open();
}
