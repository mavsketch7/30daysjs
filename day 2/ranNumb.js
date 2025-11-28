const randNum = Math.random()*100;
let js='Hola hijoputaa';
let test='Gay';


  const parrafo = document.getElementById("pero");
  const boton = document.getElementById("butt");

  // 2. Le decimos al botón qué hacer cuando se haga clic
  boton.addEventListener("click", function() {
    // 3. Leer el texto actual del párrafo
    const textoActual = parrafo.textContent;

    // 4. Reemplazar "VALIENTE" por "CRINGE" (ejemplo)
    const nuevoTexto = textoActual.replace("VALIENTE", "GAYMER");

    // 5. Escribir el nuevo texto dentro del párrafo
    parrafo.textContent = nuevoTexto;
  });

  // EJERCICIO 1. HECHO
  const challenge = '30 days of JavaScript';
  console.log(challenge);
  console.log(challenge.length);
  console.log(challenge.toUpperCase());
  console.log(challenge.toLowerCase());
  console.log(challenge.substr(0,2));
  console.log(challenge.substr(3,21));
  console.log(challenge.includes('Script'));
  console.log(challenge.split(' '));
  console.log(challenge.split());

  let social = 'Facebook, Google, Microsoft, Apple, IBM, Oracle, Amazon';
  console.log(social.split(', '));
  console.log(challenge.replace('JavaScript', 'Python'));
  console.log(challenge.charAt(15));
  console.log(challenge.charCodeAt(9));
  console.log(challenge.indexOf('3'));
  console.log(challenge.lastIndexOf('a'));
  console.log('You cannot end a sentence with because because because is a conjunction'.indexOf('because'));
  console.log('You cannot end a sentence with because because because is a conjunction'.lastIndexOf('because'));
  console.log('You cannot end a sentence with because because because is a conjunction'.search('because'));
  console.log(challenge.trim(' '));
  console.log(challenge.startsWith('30'));
  console.log(challenge.endsWith('t'));
  console.log(challenge.match(/a/gi));
  console.log('30 days of '.concat('JavaScript'));
  console.log(challenge.repeat(2));

  // EJERCICIO 2.
  console.log('The quote \'There is no exercise better for the heart than reaching down and lifting people up.\' by John Holmes teaches us to help one another.');
  console.log("Love is not patronizing and charity isn't about pity, it is about love. Charity and love are the same -- with charity you give love, so don't just give money but reach out your hand instead."); 
  console.log(typeof Number('10') == typeof 10);

  console.log(Math.round((parseFloat('9.8'))) == 10);
  console.log(Math.round(9.8) == 10); 
  console.log('python'.includes('on') && 'jargon'.includes('on'));
  console.log(Math.random() * 101);
  console.log(Math.random() * 51 + 50);
  console.log(Math.random() * 256);
  let jslength = 'JavaScript';
  let randomIndez = Math.floor(Math.random() * jslength.length);
  console.log(jslength[randomIndez]);
  console.log('1 1 1 1 1\n2 1 2 4 8\n3 1 3 9 27\n4 1 4 16 64\n5 1 5 25 125');
  console.log('You cannot end a sentence with because because because is a conjunction'.substr(31, 24)); 
  let phrase= 'Love is the best thing in this world. Some found their love and some are still looking for their love.';
  console.log(phrase.match(/love/gi));
  console.log('You cannot end a sentence with because because because is a conjunction'.match(/because/gi).length);
  let sentence = '%I $am@% a %tea@cher%, &and& I lo%#ve %te@a@ching%;. The@re $is no@th@ing; &as mo@re rewarding as educa@ting &and& @emp%o@weri@ng peo@ple. ;I found tea@ching m%o@re interesting tha@n any ot#her %jo@bs. %Do@es thi%s mo@tiv#ate yo@u to be a tea@cher!? %Th#is 30#Days&OfJavaScript &is al@so $the $resu@lt of &love& of tea&ching';
  console.log(sentence.replace(/[%$@&#;]/g, '')); 

  let phraseA='He earns 5000 euro from salary per month, 10000 euro annual bonus, 15000 euro online courses per month.';
  let sumSalary= phraseA.match(/\d+/gi);
  console.log(phraseA.match(/\d+/gi));
  console.log(sumSalary);
  let salaryMonth= Number(sumSalary[0]);
  let salaryBonus= Number(sumSalary[1]);
  let salaryOnline= Number(sumSalary[2]);
  console.log(salaryMonth*12+salaryBonus+salaryOnline*12);