const recordingList = document.getElementById("recordingList");

const totalRecordings = document.getElementById("totalRecordings");

const searchRecording = document.getElementById("searchRecording");



let recordings = JSON.parse(localStorage.getItem("callHistory")) || [];





function displayRecordings(data){


recordingList.innerHTML="";



if(data.length === 0){


recordingList.innerHTML=`

<tr>

<td colspan="6" style="text-align:center">

No recordings available

</td>

</tr>

`;

return;

}




data.forEach((call,index)=>{



let row=document.createElement("tr");



row.innerHTML=`

<td>

${call.customer}

</td>


<td>

Sarah Ahmed

</td>


<td>

${call.duration}

</td>


<td>

${call.date}

</td>


<td>


<audio controls>

<source src="audio/${call.recording || 'call1.mp3'}" type="audio/mp3">

</audio>


</td>


<td>


<button class="download" onclick="downloadRecording('${call.recording || 'call1.mp3'}')">

<i class="fa-solid fa-download"></i>

</button>


</td>


`;



recordingList.appendChild(row);



});



totalRecordings.innerHTML=data.length;



}





function downloadRecording(file){


let link=document.createElement("a");


link.href="audio/"+file;


link.download=file;


link.click();


}





searchRecording.addEventListener("input",()=>{


let value=searchRecording.value.toLowerCase();



let filtered=recordings.filter(call=>


call.customer.toLowerCase().includes(value)


);



displayRecordings(filtered);



});





displayRecordings(recordings);