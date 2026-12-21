const doctors = [
  {name:"Dr. Ananya Mehta",specialty:"GENERAL MEDICINE",experience:"12+ years",fee:"₹600 / visit",bio:"A patient-first physician who focuses on preventive care, everyday health concerns, and helping patients feel confident about their wellbeing.",photo:"https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=1000&auto=format&fit=crop"},
  {name:"Dr. Rohan Desai",specialty:"CARDIOLOGY",experience:"15+ years",fee:"₹900 / visit",bio:"Dedicated to heart health through careful assessment, clear guidance, and an approach that puts each patient's needs first.",photo:"https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=1000&auto=format&fit=crop"},
  {name:"Dr. Maya Iyer",specialty:"PAEDIATRICS",experience:"10+ years",fee:"₹700 / visit",bio:"Creates a warm, reassuring experience for children and families, with a focus on healthy development and preventive care.",photo:"https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=1000&auto=format&fit=crop"},
  {name:"Dr. Kabir Shah",specialty:"DERMATOLOGY",experience:"9+ years",fee:"₹750 / visit",bio:"Helps patients understand and care for their skin with thoughtful consultations and practical, evidence-informed advice.",photo:"https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=1000&auto=format&fit=crop"},
  {name:"Dr. Aarav Mehta",specialty:"Dentist",experience:"12+ years",fee:"₹700 / visit",bio:"Specializes in dental implants, root canal treatments and general oral care.",photo:"https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=600"},
  {name:"Dr. Rohan Malhotra",specialty:"Orthopedic Surgeon",experience:"12+ years",fee:"₹1000 / visit",bio:"Specializes in joint replacement, bone injuries and orthopedic surgery.",photo:"https://images.unsplash.com/photo-1612531386530-97286d97c2d2?w=600"},
  {name:"Dr. Ananya Kulkarni",specialty:"Gynecologist",experience:"15+ years",fee:"₹900 / visit",bio:"Specializes in women's health, menstrual disorders and reproductive health.",photo:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOTKIgURCwie91CskpJS2utvL2IX9GPxJor46aMR2-rQI2Duk6HRc7mtGp&s=10"}
];
let currentDoctor=0;
const $=id=>document.getElementById(id);
const photo=$("doctorPhoto");
function renderDoctor(){
  const d=doctors[currentDoctor];
  photo.style.opacity="0";
  setTimeout(()=>{photo.src=d.photo;photo.alt=d.name;photo.style.opacity="1"},120);
  $("doctorIndex").textContent=String(currentDoctor+1).padStart(2,"0");
  $("doctorTotal").textContent=String(doctors.length).padStart(2,"0");
  $("doctorSpecialty").textContent=d.specialty;$("doctorName").textContent=d.name;
  $("doctorBio").textContent=d.bio;$("doctorExperience").textContent=d.experience;$("doctorFee").textContent=d.fee;
  $("doctorSelect").value=String(currentDoctor);
  $("doctorDots").innerHTML="";
  doctors.forEach((doc,i)=>{const b=document.createElement("button");b.className=i===currentDoctor?"active":"";b.setAttribute("aria-label",`Show ${doc.name}`);b.addEventListener("click",()=>{currentDoctor=i;renderDoctor()});$("doctorDots").appendChild(b)});
}
function openBooking(index=currentDoctor){
  currentDoctor=index;renderDoctor();$("doctorSelect").value=String(index);
  $("bookingForm").hidden=false;$("bookingSuccess").hidden=true;$("formError").textContent="";
  $("bookingModal").classList.add("open");$("bookingModal").setAttribute("aria-hidden","false");document.body.style.overflow="hidden";
  setTimeout(()=>$("patientName").focus(),100);
}
function closeBooking(){$("bookingModal").classList.remove("open");$("bookingModal").setAttribute("aria-hidden","true");document.body.style.overflow=""}
$("prevDoctor").addEventListener("click",()=>{currentDoctor=(currentDoctor-1+doctors.length)%doctors.length;renderDoctor()});
$("nextDoctor").addEventListener("click",()=>{currentDoctor=(currentDoctor+1)%doctors.length;renderDoctor()});
$("bookDoctor").addEventListener("click",()=>openBooking());
$("closeModal").addEventListener("click",closeBooking);
$("bookingModal").addEventListener("click",e=>{if(e.target===$("bookingModal"))closeBooking()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeBooking()});
$("doctorSelect").innerHTML=doctors.map((d,i)=>`<option value="${i}">${d.name} — ${d.specialty}</option>`).join("");
$("doctorSelect").addEventListener("change",e=>{currentDoctor=Number(e.target.value);renderDoctor();$("doctorSelect").value=String(currentDoctor)});
const dateInput=$("appointmentDate");const today=new Date();dateInput.min=new Date(today.getTime()-today.getTimezoneOffset()*60000).toISOString().slice(0,10);
function showAppointment(appointment){
  $("appointmentContent").innerHTML="";
  const card=document.createElement("article");card.className="appointment-card";
  const main=document.createElement("div");
  const kicker=document.createElement("div");kicker.className="section-kicker";kicker.textContent="APPOINTMENT REQUEST";
  const h=document.createElement("h3");h.textContent=appointment.doctor;
  const desc=document.createElement("p");desc.textContent=`Requested for ${appointment.patient}`;
  const details=document.createElement("div");details.className="appointment-details";
  [[ "DATE",appointment.date ],[ "TIME",appointment.time ],[ "EMAIL",appointment.email ],[ "PHONE",appointment.phone ]].forEach(([label,value])=>{const s=document.createElement("span");const strong=document.createElement("strong");s.textContent=label;strong.textContent=value;s.appendChild(strong);details.appendChild(s)});
  main.append(kicker,h,desc,details);
  const status=document.createElement("span");status.className="status-pill";status.textContent="Request saved";
  card.append(main,status);$("appointmentContent").appendChild(card);
}
function loadAppointment(){try{const a=JSON.parse(localStorage.getItem("carewellAppointment"));if(a)showAppointment(a)}catch(e){console.warn("Could not load appointment",e)}}
$("bookingForm").addEventListener("submit",e=>{
  e.preventDefault();const form=e.currentTarget;
  if(!form.checkValidity()){form.reportValidity();$("formError").textContent="Please check the highlighted fields and try again.";return}
  const selected=doctors[Number($("doctorSelect").value)];
  const date=new Date($("appointmentDate").value+"T00:00:00");
  const appointment={patient:$("patientName").value.trim(),email:$("patientEmail").value.trim(),phone:$("patientPhone").value.trim(),doctor:selected.name,date:date.toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"}),time:$("appointmentTime").value,reason:$("visitReason").value.trim()};
  $("submitBooking").disabled=true;$("submitBooking").textContent="Saving request…";
  try{localStorage.setItem("carewellAppointment",JSON.stringify(appointment));showAppointment(appointment);form.hidden=true;$("bookingSuccess").hidden=false}
  catch(err){$("formError").textContent="Your browser could not save this request. Please check browser storage settings."}
  finally{$("submitBooking").disabled=false;$("submitBooking").innerHTML='Request appointment <span>↗</span>'}
});
$("viewAppointment").addEventListener("click",()=>{closeBooking();$("appointment").scrollIntoView({behavior:"smooth"})});
$("themeToggle").addEventListener("click",()=>{document.body.classList.toggle("dark");localStorage.setItem("carewellTheme",document.body.classList.contains("dark")?"dark":"light")});
if(localStorage.getItem("carewellTheme")==="dark")document.body.classList.add("dark");
$("menuToggle").addEventListener("click",()=>{const open=$("mainNav").classList.toggle("open");$("menuToggle").setAttribute("aria-expanded",String(open))});
document.querySelectorAll(".main-nav a").forEach(a=>a.addEventListener("click",()=>{$("mainNav").classList.remove("open");$("menuToggle").setAttribute("aria-expanded","false")}));
renderDoctor();loadAppointment();
