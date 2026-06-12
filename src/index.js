$(document).ready(function () {

    $("#form").submit(function (e) {

        e.preventDefault();

        let name = $("#name").val();
        let surname = $("#surname").val();
        let salary = $("#salary").val();
        let birthdate = $("#birthdate").val();
        let level = $("#level").val();

        if(name == "" || surname == "" || salary == "" || birthdate == "" || level == ""){
            alert("Please fill all fields");
            return;
        }

        console.log(name);
        console.log(surname);
        console.log(salary);
        console.log(birthdate);
        console.log(level);

        alert("Form submitted");
    });

});