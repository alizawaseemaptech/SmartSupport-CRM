const tableBody = document.querySelector(".history-table tbody");


let historyData = JSON.parse(localStorage.getItem("callHistory")) || [];



function loadHistory(){


tableBody.innerHTML="";



if(historyData.length===0){

tableBody.innerHTML=`

<tr>

<td colspan="7" style="text-align:center">

No Calls Available

</td>

</tr>

`;

return;

}




historyData.forEach(call=>{


let row=document.createElement("tr");


row.innerHTML=`

<td>
${call.customer}
</td>


<td>

<span class="incoming">

${call.type}

</span>

</td>


<td>

Sarah Ahmed

</td>


<td>

${call.duration}

</td>


<td>

<span class="completed">

${call.status}

</span>

</td>


<td>

<button class="play">

<i class="fa-solid fa-play"></i>

</button>

</td>


<td>

${call.date}

</td>


`;



tableBody.appendChild(row);



});


}



loadHistory();
