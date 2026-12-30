function login()


{
	let user=document.getElementById("username").value;
	let pass=document.getElementById("password").value;
	if(user=="student"&&pass=="12345"){
		document.getElementById("message").innerHTML="Login successful!Welcome student";
		document.getElementById("message").style.color="green";
	}
	else{
		document.getElementById("message").innerHTML="Invalid username or password!";
		document.getElementById("message").style.color="red";
	}
		return false;
}