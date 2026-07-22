function checkVowels(){
    let inputText = document.getElementById('textInput').value;
    let resultDiv = document.getElementById('result');
    let errorDiv = document.getElementById('error');
    resultDiv.textContent = "";
    
   
    if(!inputText){
        alert("Please Enter any Text"); 
        return;
    }

    let vowels = ['a', 'e', 'i', 'o', 'u', 'A', 'E', 'I', 'O', 'U'];
    let count = 0;

    for(let i = 0; i < inputText.length; i++){
        if(vowels.includes(inputText[i])){
            count++;
        }
    }

    resultDiv.textContent = "Number of Vowels: " + count;
}

function clearText(){
    document.getElementById('textInput').value = "";
   document.getElementById('result').textContent = "";
}