$(function() { // Makes sure that your function is called once all the DOM elements of the page are ready to be used.
    
    // Called function to update the name, happiness, and weight of our pet in our HTML
    checkAndUpdatePetInfoInHtml();
  
    // When each button is clicked, it will "call" function for that button (functions are below)
    $('.treat-button').click(clickedTreatButton);
    $('.play-button').click(clickedPlayButton);
    $('.exercise-button').click(clickedExerciseButton);
    $('.submit-button').click(setPetInfo);
  


    
  })
    function Pet(name, weight, happiness, gender, img, isShiny){
      this.name = name;
      this.weight = weight;
      this.happiness = happiness;
      this.gender = gender;
      this.img = img;
      this.isShiny = isShiny;
    }
    
    // Add a variable "pet_info" equal to a object with the name (string), weight (number), and happiness (number) of your pet
    var pet_info = new Pet("", "", 0, "", "", "");

    function setPetInfo() {
      pet_info.name = $('#pet_name').val(); 
      pet_info.weight = $('#pet_weight').val(); 
      pet_info.gender = $('input[name="pet_gender"]:checked').val();
      pet_info.img = setPetImg();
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
            return "images/shiny_eevee.png"; //shiny male eevee pic
          }
          else {
            return "images/shiny_eevee.png"; //shiny female eeve pic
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
    function clickedTreatButton() {
      // Increase pet happiness
      pet_info.happiness++;
      checkHappinessToEvolve();
      // Increase pet weight
      pet_info.weight++;
      checkAndUpdatePetInfoInHtml();
    }
    
    function clickedPlayButton() {
      // Increase pet happiness
      pet_info.happiness++;
      checkHappinessToEvolve();
      // Decrease pet weight
      pet_info.weight--;
      checkAndUpdatePetInfoInHtml();
    }
    
    function clickedExerciseButton() {
      // Decrease pet happiness
      pet_info.happiness--;
      // Decrease pet weight
      pet_info.weight--
      checkAndUpdatePetInfoInHtml();
    }
  
    function checkAndUpdatePetInfoInHtml() {
      checkWeightAndHappinessBeforeUpdating();  
      updatePetInfoInHtml();
    }
    
    function checkWeightAndHappinessBeforeUpdating() {
      // Add conditional so if weight is lower than zero.
      if(pet_info.weight < 0)
        pet_info.weight++; //add 1 to weight back so it goes from -1 to 0
    }
    function checkHappinessToEvolve(){
      if(pet_info.happiness > 29 && pet_info.isShiny == true) { //after 30 evolve into solveon
        pet_info.img = "images/shiny_sylveon_pic.png";
      }
      else if(pet_info.happiness > 29){
        pet_info.img = "images/sylveon_pic.png";
      }

    }
    
    // Updates your HTML with the current values in your pet_info object
    function updatePetInfoInHtml() {
      $('.name').text(pet_info.name);
      $('.weight').text(pet_info.weight);
      $('.happiness').text(pet_info.happiness);
      $('.gender').text(pet_info.gender);
      $('.pet-image').attr('src', pet_info.img);
    }
  