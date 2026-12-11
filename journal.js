let entries = [
    {date:'1/12/2026', mood:'happy', energy:8,text:'new month'},
    {date:'2/12/2026', mood:'sad', energy:3,text:'got flu '},
    {date:'3/12/2026', mood:'disappointed', energy:4,text:'United lost again '},
    {date:'4/12/2026', mood:'happy', energy:7,text:'completion of week 1'},
    {date:'5/12/2026', mood:'nervous', energy:5,text:'am i learning something?'}

];

//1. check if entry with this date already exist
//2. if it exist, update mood, energy and text
//3.else add a new one
function addEntry(date,mood,energy,text) {
    let existingDate = entries.find(e=>e.date===date);
    if (existingDate){
        existingDate.mood = mood;
        existingDate.energy = energy;
        existingDate.text = text;

    } else{
            return entries.push({date,mood,energy,text});

    }
}

function getByDate(date) {
    // find entry where e.date===date and return date
    return entries.find(e=>e.date===date);
    
    
}

function getGooddays() {
    return entries.filter(entry=>entry.energy>=7);
}

//console.log(getGooddays());
//console.log(entries.map(entry=>entry.mood));
//i need to create a fn named getLowDays
//i need days with low energy
//the days with low energy is 4 and below
function getLowDays() {
    return entries.filter(entry => entry.energy<=4);
}

//console.log(getLowDays());

//using our addEntry fn,
//i will add a new object for today
// i will call addEntry() with the arg given
addEntry('3/12/2026','tired',5,'coding but improving');
//console.log(entries);
console.log(getByDate('2/12/2026'));

