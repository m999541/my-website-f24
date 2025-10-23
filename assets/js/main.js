//  بيانات الفعاليات تاريخ , اسم...
var events=
[
  {title:"معرض دمشق الدولي", city:"دمشق", date:"2025-10-20", type:"ثقافي", img:"assets/img/damascus.jpg", desc:"معرض يشمل أحدث الفعاليات الثقافية والفنية في دمشق."},
  {title:"حفل غنائي على الساحل", city:"اللاذقية", date:"2025-10-22", type:"ترفيهي", img:"assets/img/latakia.jpg", desc:"حفل موسيقي على الساحل اللاذقي يجمع الفنانين المحليين."},
  {title:"مهرجان ثقافي", city:"السويداء", date:"2025-10-25", type:"ثقافي", img:"assets/img/suwaida.jpg", desc:"مهرجان ثقافي وعائلي يعرض التراث والفنون."},
  {title:"زيارة متحف طرطوس", city:"طرطوس", date:"2025-10-28", type:"ثقافي", img:"assets/img/tartous.jpg", desc:"عرض لمقتنيات التراث في المتحف."},
  {title:"مهرجان موسيقي", city:"حلب", date:"2025-10-30", type:"ترفيهي", img:"assets/img/aleppo.jpg", desc:"مهرجان موسيقي كبير في حلب."},
  {title:"امسية موسيقية", city:"حماة", date:"2025-11-02", type:"ترفيهي", img:"assets/img/hama.jpg", desc:"حفل ثقافي يقدم عروضاً فنية متنوعة."}
];

//  عرض جميع الفعاليات 
var eventContainer=document.getElementById('eventContainer');

if(eventContainer)
{
  for(var i=0; i<events.length; i++)
  {
    var e=events[i];

    // إنشاء الأعمدة والكارد
    var col=document.createElement('div'); col.className='col-md-4 mb-4';
    var card=document.createElement('div'); card.className='card p-2';
    var img=document.createElement('img'); img.src=e.img; img.alt=e.title; img.className='card-img-top';
    var cardBody=document.createElement('div'); cardBody.className='card-body';
    var h5=document.createElement('h5'); h5.className='card-title'; h5.innerHTML=e.title;
    var pCity=document.createElement('p'); pCity.innerHTML="<strong>المدينة:</strong> "+e.city;
    var pDate=document.createElement('p'); pDate.innerHTML="<strong>التاريخ:</strong> "+e.date;
    var pType=document.createElement('p'); pType.innerHTML="<strong>التصنيف:</strong> "+e.type;
    var pDesc=document.createElement('p'); pDesc.innerHTML=e.desc;

    // زر التفاصيل
    var btn=document.createElement('button'); btn.innerHTML="التفاصيل"; btn.className='btn btn-primary details-btn'; btn.eventData=e;

    // إضافة العناصر للكرت
    cardBody.appendChild(h5); cardBody.appendChild(pCity); cardBody.appendChild(pDate); cardBody.appendChild(pType); cardBody.appendChild(pDesc); cardBody.appendChild(btn);
    card.appendChild(img); card.appendChild(cardBody); col.appendChild(card); eventContainer.appendChild(col);
  }
}

// إضافة أحداث زر التفاصيل 
var allButtons=document.getElementsByClassName('details-btn');

for(var i=0; i < allButtons.length; i++)
{
  allButtons[i].onclick=function()
  {
    var data=this.eventData;
    localStorage.setItem('selectedEventTitle',data.title);
    localStorage.setItem('selectedEventCity',data.city);
    localStorage.setItem('selectedEventDate',data.date);
    localStorage.setItem('selectedEventType',data.type);
    localStorage.setItem('selectedEventImg',data.img);
    localStorage.setItem('selectedEventDesc',data.desc);
    window.location.href='event.html';
  };
}

//  فلترة حسب تصنيف الفعالية(ثقافي....) 
function filterCategory(cat)
{
  for(var i=0; i<events.length; i++)
  {
    var e=events[i];
    var card=eventContainer.children[i];

    if(cat==='جميع'||e.type===cat)
      {
        card.style.display='block';
      }

    else
      {
        card.style.display='none';
      }
  }
}


//  فلترة حسب التاريخ 
function filterDate(dateVal)
{
  for(var i=0; i < events.length; i++)
  {
    var e=events[i];
    var card=eventContainer.children[i]; 

    if(dateVal===''||e.date===dateVal)
      {
        card.style.display='block';
      }

    else
      {
        card.style.display='none';
      }
  }
}




// عرض التفاصيل لكل فعالية 
if(document.getElementById('eventTitle'))
{
  var title=localStorage.getItem('selectedEventTitle');

  var city=localStorage.getItem('selectedEventCity');
  var date=localStorage.getItem('selectedEventDate');
  var type=localStorage.getItem('selectedEventType');
  var img=localStorage.getItem('selectedEventImg');
  var desc=localStorage.getItem('selectedEventDesc');

  if(title && img && desc)
  {

    document.getElementById('eventTitle').innerHTML=title;
    document.getElementById('eventImg').src=img;
    document.getElementById('eventDesc').innerHTML="<strong>المدينة:</strong> "+city+
                                                   "<br><strong>التاريخ:</strong> "+date+
                                                   "<br><strong>التصنيف:</strong> "+type+
                                                   "<br><br>"+desc;
  }
}
