$(function() { // Makes sure that your function is called once all the DOM elements of the page are ready to be used.
    
    // Called function to update the name, happiness, and weight of our pet in our HTML
    checkAndUpdatePetInfoInHtml();
    // When each button is clicked, it will "call" function for that button (functions are below)
    $('.treat-button').click(clickedTreatButton);
    $('.play-button').click(clickedPlayButton);
    $('.exercise-button').click(clickedExerciseButton);
    $('.battle-button').click(clickedBattleButton);
    $('.submit-button').click(function () {
      setPetInfo();
      $('.submission').toggle();
    });
    $('.stats-button').click(function () {
      $('.dashboard .stats').toggle();
    });
      
  
  })
    function Pet(name, weight, happiness, gender, img, level, isShiny){
      this.name = name;
      this.weight = weight;
      this.happiness = happiness;
      this.gender = gender;
      this.img = img;
      this.level = level;
      this.isShiny = isShiny;
    }
    
    // Add a variable "pet_info" equal to a object with the name (string), weight (number), and happiness (number) of your pet
    var pet_info = new Pet("", 0, 0, "", "", 0, "");
    var message = "";

    function setPetInfo() {
      pet_info.name = $('#pet_name').val(); 
      pet_info.weight = parseInt($('#pet_weight').val(), 10);
      pet_info.gender = $('input[name="pet_gender"]:checked').val();
      pet_info.img = setPetImg();
      pet_info.level = 1;
      pet_info.isShiny = setShiny()
      checkAndUpdatePetInfoInHtml();
    }
    function setShiny() {
       if(Math.floor(Math.random() * 10) === 0){
         return true;
       }
       else{
        return false;
       }
    }

    function setPetImg(){
       if(pet_info.isShiny == true) { // 1/10 chance for shiny eevee
          if(pet_info.gender === "Male"){
            message = "You got a shiny Eevee!";
            return "images/shiny_eevee.png"; //shiny male eevee pic
          }
          else {
            message = "You got a shiny Eevee!";
            return "images/shiny_eevee.png"; 
          }
        }
        else {
           if(pet_info.gender === "Male"){
           return "images/eevee_male.jpg"; //male eevee pic
          }
          else {
           return "images/eevee_female.png"; //female eeve pic
          }
        }
    }

    function setMessage(choice) {
      if (choice == "treat") {
        const messages = [
          "Your Eevee happily munches the treat!  +2 happiness +2 weight",
          "That snack hit the spot!  +2 happiness +2 weight",
          "Your Eevee wags its tail after the treat!  +2 happiness +2 weight"
        ];
        return messages[Math.floor(Math.random() * messages.length)];
      }
      else if (choice == "play") {
        const messages = [
          "Your Eevee had a blast playing!  +2 happiness",
          "So much fun! Your Eevee is excited!  +2 happiness",
          "Playtime was a success! +2 happiness"
        ];
        return messages[Math.floor(Math.random() * messages.length)];
      }
      else if (choice == "exercise") {
        const messages = [
          "Your Eevee got a good workout! -1 happiness -1 weight",
          "That was tiring but healthy! -1 happiness -1 weight",
          "Your Eevee feels stronger after exercising! -1 happiness -1 weight"
        ];
        return messages[Math.floor(Math.random() * messages.length)];
      }
      else { // battle
        const messages = [
          "Your Eevee fought bravely! +1 Level",
          "That was an intense battle! +1 Level",
          "Your Eevee gained experience from the fight! +1 Level"
        ];
        return messages[Math.floor(Math.random() * messages.length)];
      }
    }


    function clickedTreatButton() {
      // Increase pet happiness
      pet_info.happiness+=2;
      checkHappinessToEvolve();
      // Increase pet weight
      pet_info.weight+=2;
      message = setMessage("treat");
      checkAndUpdatePetInfoInHtml();
    }
    
    function clickedPlayButton() {
      // Increase pet happiness
      pet_info.happiness+=2;
      checkHappinessToEvolve();
      // Decrease pet weight
      pet_info.weight--;
      message = setMessage("play");
      checkAndUpdatePetInfoInHtml();
    }
    
    function clickedExerciseButton() {
      // Decrease pet happiness
      pet_info.happiness--;
      // Decrease pet weight
      pet_info.weight--
      message = setMessage("exercise");
      checkAndUpdatePetInfoInHtml();
    }

    function clickedBattleButton() {
      // Decrease pet weight
      pet_info.weight = pet_info.weight - 2;
      // Decrease pet happiness
      pet_info.happiness = pet_info.happiness - 2;
      pet_info.level++;
      message = setMessage("battle");
      checkAndUpdatePetInfoInHtml();
    }
  
    function checkAndUpdatePetInfoInHtml() {
      checkWeightAndHappinessBeforeUpdating();  
      updatePetInfoInHtml();
    }
    
    function checkWeightAndHappinessBeforeUpdating() {
      // Add conditional so if weight is lower than zero.
      if(pet_info.weight <= -1) {
         pet_info.weight++; //add 1 to weight back so it goes from -1 to 0
        message = "weight can't go below 0!"
      }
       

      if(pet_info.happiness <= -1) {
         pet_info.happiness++; //add 1 to happiness back so it goes from -1 to 0
        message = "happiness can't go below 0! "
      }
       
    }
    function checkHappinessToEvolve(){
      if(pet_info.happiness > 29 && pet_info.isShiny == true) { //after 30 evolve into solveon
        message = "Your Eevee Evolved!";
        pet_info.img = "images/shiny_sylveon_pic.png";
      }
      else if(pet_info.happiness > 29){
        message = "Your Eevee Evolved!";
        pet_info.img = "images/sylveon_pic.png";
      }

    }
    
    // Updates your HTML with the current values in your pet_info object
    function updatePetInfoInHtml() {
      $('.name').text(pet_info.name);
      $('.weight').text(pet_info.weight);
      $('.happiness').text(pet_info.happiness);
      $('.gender').text(pet_info.gender);
      $('.level').text(pet_info.level);
      $('.pet-image').attr('src', pet_info.img);

      $("<p>" + message + "</p>")
      .hide()
      .prependTo('.message')
      .fadeIn();
      if ($('.message p').length > 3) {
        $('.message p').last().remove();
      }
    }
  