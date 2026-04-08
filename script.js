gsap.to("#box",{
    x:1000,  //position
    duration:1, //the time it takes to complete the animation
    delay:1, //the time before the animation starts
    rotate:360, //rotation
    //backgroundColor:"yellow",
    //borderRadius:"50%",
    //scale:0.5 //scaling
    //repeat:1 ,//the number of times the animation should repeat
    repeat:-1, //infinite loop
    yoyo:true //animation will reverse on every alternate repeat
})

{/*gsap.from("#box2",{
    x:1000,
    duration:2,
    delay:1
})*/}

{/*gsap.from("h1",{
    // color:"red",
    opacity:0, //initial opacity
    duration:1,  
    delay:1,
    y:20,  //initial position
    stagger:-1   //the time between the start of each animation
})*/}