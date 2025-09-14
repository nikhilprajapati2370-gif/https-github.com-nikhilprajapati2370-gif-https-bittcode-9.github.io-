const JD_CLIENT_ID = "8992d025efb41d6ce88bbb13fa885242";
const JD_CLIENT_SECRET = "155efb6b7ba6b104bc2d1477985ee2aa59766ae7ce18358c74a0303f280ce59c";

function runCode(){
    const code = document.getElementById("code-editor").value;
    const lang = document.getElementById("language").value;
    const payload = { script: code, language: lang, versionIndex: "0", clientId: JD_CLIENT_ID, clientSecret: JD_CLIENT_SECRET };
    fetch("https://api.jdoodle.com/v1/execute", {
        method: "POST",
        headers: { 'Content-Type':'application/json' },
        body: JSON.stringify(payload)
    }).then(function(res){ return res.json(); }).then(function(data){
        document.getElementById("output").innerText = data.output || JSON.stringify(data);
    }).catch(function(err){
        document.getElementById("output").innerText = "Error: " + err.message;
    });
}
