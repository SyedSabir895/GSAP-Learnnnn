// // // // // gsap.to("#box",{
// // // // //     x:1500,  //position
// // // // //     duration:1.5, //the time it takes to complete the animation
// // // // //     delay:1, //the time before the animation starts
// // // // //     rotate:360, //rotation
// // // // //     //backgroundColor:"yellow",
// // // // //     //borderRadius:"50%",
// // // // //     //scale:0.5 //scaling
// // // // //     //repeat:1 ,//the number of times the animation should repeat
// // // // //     //repeat:-1, //infinite loop
// // // // //     //yoyo:true //animation will reverse on every alternate repeat
// // // // // })

// // // // // gsap.to("#box2",{
// // // // //     x:1500,
// // // // //     backgroundColor:"pink",
// // // // //     duration:1.5,  
// // // // //     delay:2.5
// // // // // })

// // // // // gsap.to("#box3",{
// // // // //     x:1500,
// // // // //     backgroundColor:"pink",
// // // // //     duration:1.5,
// // // // //     delay:2.5
// // // // // })

// // // // // {/*gsap.from("h1",{
// // // // //     // color:"red",
// // // // //     opacity:0, //initial opacity
// // // // //     duration:1,  
// // // // //     delay:1,
// // // // //     y:20,  //initial position
// // // // //     stagger:-1   //the time between the start of each animation
// // // // // })*/}


// // // // var tl = gsap.timeline()

// // // // tl.from("h2",{
// // // //     opacity:0,
// // // //     duration:1,
// // // //     y:-20,
// // // //     delay:0.5
// // // // })
// // // // tl.from("h4",{
// // // //     opacity:0,
// // // //     duration:1,
// // // //     y:-20,
// // // //     stagger:0.3
// // // // })

// // // // tl.from("h1",{
// // // //     y:20,
// // // //     opacity:0,
// // // //     duration:1,
// // // //     scale:0.5
// // // // })



// // // gsap.from("#page1 #box",{
// // //     scale:0,
// // //     delay:1,
// // //     duration:2,
// // //     rotate:360
// // // })

// // // gsap.from("#page2 #box",{
// // //     scale:0,
// // //     delay:1,
// // //     duration:2,
// // //     rotate:360,
// // //     scrollTrigger:{
// // //         trigger:"#page2 #box",
// // //         scroller:"body",
// // //         markers:true,
// // //         start:"top 60%"

// // //     }
// // // })


// // gsap.from("#page2 h1",{
// //     opacity: 0,
// //     duration:2,
// //     x:500,
// //     scrollTrigger:{
// //         trigger: "#page2 h1",
// //         scroller: "body",
// //         markers : true,
// //         start: "top 50%"
// //     }
// // })
// // gsap.from("#page2 h2",{
// //     opacity: 0,
// //     duration:2,
// //     x:-500,
// //     scrollTrigger:{
// //         trigger: "#page2 h2",
// //         scroller: "body",
// //         markers : true,
// //         start: "top 50%"
// //     }
// // })



// gsap.from("#page2 #box",{
//     scale:0,
//     opacity:0,
//     duration:1,
//     rotate:720,
//     scrollTrigger:{
//         trigger: "#page2 #box",
//         scroller: "body",
//         markers:true,
//         start: "top 60%",
//         end: "top 30%",
//         scrub:2,
//         pin:true
//     }
// })



//scroll-effect
gsap.to("#page2 h1",{
    transform:"translateX(-150%)",
    scrollTrigger:{
        trigger:"#page2",
        scroller: "body",
        markers:true,
        start:"top 0%",
        end:"top -150%",
        scrub:2,
        pin:true

    }
})