const calorie_counter=document.getElementById('calorie-counter');
const budget_number_input = document.getElementById('budget');
const entry_dropdown = document.getElementById('entry-dropdown');
const add_entry_button = document.getElementById('add-entry');
const clear_button = document.getElementById('clear');
const output = document.getElementById('output');
let isError = false;
function clean_input_string(str) {
const regex = /[+-\s]/g;
return str.replace(regex, '');
}
function is_invalid_input(str) {
const regex = /\d+e\d+/i;
return str.match(regex);
}
function add_entry() {
const target_input_container = document.querySelector(`#${entry_dropdown.value} .input-container`);
const entry_number = target_input_container.querySelectorAll('input[type="text"]').length + 1;
const HTMLString = `
<label for="${entry_dropdown.value}-${entry_number}-name">Entry ${entry_number} Name</label>
<input type="text" id="${entry_dropdown.value}-${entry_number}-name" placeholder="Name" />
<label for="${entry_dropdown.value}-${entry_number}-calories">Entry ${entry_number} Calories</label>
<input type="number" min="0" id="${entry_dropdown.value}-${entry_number}-calories" placeholder="Calories"/>`;
target_input_container.insertAdjacentHTML('beforeend', HTMLString);
}
function calculate_calories(e) {
e.preventDefault();
isError = false;
const breakfast_number_inputs = document.querySelectorAll("#breakfast input[type='number']");
const lunch_number_inputs = document.querySelectorAll("#lunch input[type='number']");
const dinner_number_inputs = document.querySelectorAll("#dinner input[type='number']");
const snacks_number_inputs = document.querySelectorAll("#snacks input[type='number']");
const exercise_number_inputs = document.querySelectorAll("#exercise input[type='number']");
const breakfast_calories = get_calories_from_inputs(breakfast_number_inputs);
const lunch_calories = get_calories_from_inputs(lunch_number_inputs);
const dinner_calories = get_calories_from_inputs(dinner_number_inputs);
const snacks_calories = get_calories_from_inputs(snacks_number_inputs);
const exercise_calories = get_calories_from_inputs(exercise_number_inputs);
const budget_calories = get_calories_from_inputs([budget_number_input]);
if (isError) {
return;
}
const consumed_calories = breakfast_calories + lunch_calories + dinner_calories + snacks_calories;
const remaining_calories = budget_calories - consumed_calories + exercise_calories;
const surplus_or_deficit = remaining_calories < 0 ? 'Surplus' : 'Deficit';
output.innerHTML = `
<span class="${surplus_or_deficit.toLowerCase()}">${Math.abs(remaining_calories)} Calorie ${surplus_or_deficit}</span>
<hr>
<p>${budget_calories} Calories Budgeted</p>
<p>${consumed_calories} Calories Consumed</p>
<p>${exercise_calories} Calories Burned</p>`;
output.classList.remove('hide');
}
function get_calories_from_inputs(list) {
let calories = 0;
for (const item of list) {
const curr_al = clean_input_string(item.value);
const invalid_input_match = is_invalid_input(curr_al);
if (invalid_input_match) {
alert(`Invalid Input: ${invalid_input_match[0]}`);
isError = true;
return null;
}
calories += Number(curr_al);
}
return calories;
}
function clearForm() {
const input_containers = Array.from(document.querySelectorAll('.input-container'));
for (const container of input_containers) {
container.innerHTML = '';
}
budget_number_input.value = '';
output.innerText = '';
output.classList.add('hide');
}
add_entry_button.addEventListener("click", add_entry);
calorie_counter.addEventListener("submit", calculate_calories);
clear_button.addEventListener("click",clearForm);