var currentPage = '#page3'
var recordButton, audioFile, recorder
var audioRecording = false
var speechButton, textInput

// Set the video capture as a global variable.
var capture;

//P5 setup() bliver kaldt EN gang før siden vises 
function setup(){
    noCanvas()
    
    //VIDEO
    // Use the createCapture() function to access the device's
    // camera and start capturing video.
    capture = createCapture(VIDEO);
    //Put the capture frame inside page 1
    select('#page1').child(capture)
    // Make the capture frame half of the canvas.
    capture.size(720, 468);

    //AUDIO
    mic = new p5.AudioIn()
    mic.start()
    audioFile = new p5.SoundFile()

    recorder = new p5.SoundRecorder()
    recorder.setInput(mic)


    //Bind the DOM button 
    recordButton = select('#recordButton')
    recordButton.mousePressed(toggleRecording)

    //SPEECH SYNTHESIS
    speechButton = select('#speechButton')
    textInput = select('#textInput')
    var inp = textInput.value()
    speechButton.mousePressed(()=>sayText(inp))

    shiftPage(currentPage)
    //Sæt menu op
    //Hent alle sider som et array
    var allPages = selectAll('.page')
    //Løb listen igennem en for en 
    allPages.map(
       page => {
        //Lav et nyt <a> element 
        var menuItem = createElement('a')
        //Sæt a taggets html til sidens titel
        menuItem.html(page.attribute('title'))
        //sæt eventlistener på a tagget
        menuItem.mousePressed(
            () => shiftPage('#' + page.attribute('id'))
        )
        //sæt a tagget ind i sidebaren
        select('.sidebar').child(menuItem)
       }
    )
}

function toggleRecording() {
  if (!audioRecording) {
    recorder.record(audioFile)
    audioRecording = true
    recordButton.html('Stop & play')
  } else {
    recorder.stop()
    audioRecording = false
    recordButton.html('Record')
    setTimeout(()=>{
        audioFile.play()
    }, 1000)
  }
}


function sayText(txt) {
  const utter = new SpeechSynthesisUtterance(txt)
  utter.lang = 'da-DK'
  utter.rate = 1
  utter.pitch = 1

  speechSynthesis.speak(utter)
}




function shiftPage(newPage){
    select(currentPage).removeClass('show')
    select(newPage).addClass('show')
    currentPage = newPage
}
