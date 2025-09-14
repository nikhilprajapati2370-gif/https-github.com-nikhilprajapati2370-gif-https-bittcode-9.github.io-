const db = firebase.firestore();
function loadCourses(){
    const container = document.getElementById("featured-courses") || document.getElementById("courses-list");
    if(!container) return;
    db.collection("courses").get().then(function(snapshot){
        container.innerHTML = "";
        snapshot.forEach(function(doc){
            var course = doc.data();
            var id = doc.id;
            container.innerHTML += '<div class="bg-white p-4 rounded shadow course-card"><h3 class="text-xl font-bold mb-2">' + course.name + '</h3><p class="mb-2">Faculty: ' + course.faculty + '</p><p class="mb-2">Price: ₹' + course.price + '</p><div class="flex gap-2"><a href="course-detail.html?id=' + id + '" class="bg-gray-200 px-3 py-1 rounded">Details</a><button onclick="enroll(\'' + id + '\', ' + course.price + ')" class="bg-blue-600 text-white px-4 py-2 rounded">Enroll</button></div></div>';
        });
    });
}
window.addEventListener('load', loadCourses);
