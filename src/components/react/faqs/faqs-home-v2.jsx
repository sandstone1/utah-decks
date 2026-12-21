


// import in the useEffect, useRef hooks
import { useEffect, useRef } from 'react';
// import in Animating Gradient Blur component
import AnimatingGradientBackground from '../animations/animating-gradient/animating-gradient-background-v26';
// import in Animating Gradient Blur component
import AnimatingGradientBackground2 from '../animations/animating-gradient/animating-gradient-background-v27';
// import in the Circle component
import CircleComponent from '../animations/circle/circle-v9';
// import in the Material Design phone icon
import { MdOutlinePhoneAndroid } from 'react-icons/md';
// import in the Font Awesome plus icon
import { FaPlus } from "react-icons/fa";
// import in our stylesheet
import styles from './faqs-home-v2.module.scss';



export default function FaqsHomeComponent() {

    // ==============================
    // component state
    // ==============================

    // remember this initial state can be updated by using client side data fetching as
    // needed

    // remember we don't need to set component level state in order to see the data in the
    // page source; however, it makes sense to set component level state if we will use
    // client side data fetching to update the data as needed

    // ==============================
    // zustand state
    // ==============================

    // ==============================
    // destructure props
    // ==============================

    // ==============================
    // define variables
    // ==============================

    // ==============================
    // useRef();
    // ==============================

    // use the useRef(); hook to create a reference to a DOM element(s)
    const wrapperRef    = useRef( null );
    const h2Ref         = useRef( null );
    const p2Ref         = useRef( null );
    const div3Ref       = useRef( null );
    const question1Ref  = useRef( null );
    const question2Ref  = useRef( null );
    const question3Ref  = useRef( null );
    const question4Ref  = useRef( null );
    const question5Ref  = useRef( null );
    const question6Ref  = useRef( null );
    const question7Ref  = useRef( null );

    // ==============================
    // useSession();
    // ==============================

    // ==============================
    // initialize the context
    // ==============================

    // ==============================
    // useEffect();
    // ==============================

    // ==============================
    // useEffect 1
    // ==============================

    // ==============================
    // purpose - fade in and slide in our badges and h2
    // ==============================

    useEffect( () => {

        // ==============================
        // code block 1
        // ==============================

        // ==============================
        // get the browser width
        // ==============================

        let browserWidth = window.innerWidth;

        // ==============================
        // code block 2
        // ==============================

        // ==============================
        // intersection observer
        // ==============================

        // ==============================
        // use the web animations api for the animation
        // ==============================

        // options object
        const servicesOptions = {

            root : null, // this is the default and this means our viewport is the canvas
            // we are working with here
            threshold : 0.0, // this value can be between 0 and 1 and 0 is the default and
            // 0 means that as soon as any little piece enters the defined viewport the
            // intersection observer will fire
            rootMargin : '0px 0px -150px 0px' // this works like margin in css and this
            // can help us control when the intersection observer fires

            // remember, it's the bottom rootMargin that controls when the element
            // isIntersecting

            // remember, a positive 400px bottom root margin means that isIntersecting
            // will be true once the user gets to a point in the code that is 400px
            // above the ref; in other words, a positive root margin is great for pre
            // loading images

            // remember, a negative 50px bottom root margin means that isIntersecting
            // will be true once the user gets to a point in the code that is 50px
            // below the ref; in other words, a negative root margin is great if want
            // to fade in text or slide up some elements

        } // end of options object

        // create the intersection observer and save the result to the const
        // servicesObserver
        const servicesObserver = new IntersectionObserver( 

            // we pass in 2 arguments to the IntersectionObserver : a function and an
            // options object

            // the first argument ( i.e. the function )
            function( entries, servicesObserver ) { 

                entries.forEach( ( entry ) => {

                    // if our element is in the viewport then do something
                    if ( entry.isIntersecting ) {

                        // test
                        // ==============================
                        // important comment
                        // ==============================
                        // log the entry to console so that we can see the 
                        // IntersectionObserverEntry object and what we are concerned
                        // with is the isIntersecting value
                        // console.log( entry );

                        // test
                        // ==============================
                        // important comment
                        // ==============================
                        // if the user ever reloads the page we can use
                        // entry.boundingClientRect.top to tell where the user is at
                        // on the page and then act accordingly
                        // console.log( entry.boundingClientRect.top );

                        // ==============================
                        // TEST 1 ( see TEST 2 below )
                        // ==============================
    
                        // ==============================
                        // entry.boundingClientRect.top > 0 if statement
                        // ==============================

                        // ==============================
                        // additional check
                        //
                        // remember, we want to check and see if the user is scrolling
                        // up or down and depending on the direction we want different
                        // code to run
                        //
                        // remember, this check is only useful if the user had reloaded
                        // the page and happens to be underneth the container and the user
                        // is scrolling up to this container and the reason this
                        // code is useful is because it prevents the opacity and slide up
                        // animation from running a second time as the user is scrolling
                        // up to this container
                        // ==============================

                        // ==============================
                        // entry.boundingClientRect.top definition : " This property tells
                        // you the vertical position of the element relative to the top of
                        // the viewport. If it's less than 0, the element is above the top
                        // edge of the viewport. "
                        // ==============================

                        // determine if the user is scrolling down and if so then run
                        // our opacity and slide up animation
                        if ( entry.boundingClientRect.top > 0 ) {

                            // Element entered from the bottom or when the user is scrolling
                            // down
                            // console.log( 'Element entered from the bottom' );

                            // ==============================
                            // animation - opacity and slide in
                            // ==============================
                            // ==============================
                            // browserWidth > 768 && browserWidth <= 1728
                            // ==============================

                            if (
                                wrapperRef.current &&
                                h2Ref.current &&
                                p2Ref.current &&
                                question1Ref.current &&
                                question2Ref.current &&
                                question3Ref.current &&
                                question4Ref.current &&
                                question5Ref.current &&
                                question6Ref.current &&
                                question7Ref.current &&
                                ( browserWidth > 1728 )
                            ) {

                                // ==============================
                                // h2 div
                                // ==============================

                                h2Ref.current.animate(

                                    [

                                        {
                                            opacity   : 0,
                                            transform : "translateY( 6.0rem )"
                                        }, 
                                        {
                                            opacity   : 1,
                                            transform : "translateX( 0 )"
                                        }

                                    ],
                                    {

                                        duration   : 400,
                                        easing     : "ease-out",
                                        delay      : 0,
                                        iterations : 1, // this is the default but leave for reference purposes
                                        fill       : "forwards" // this lets the " element retain the style values
                                        // from the last keyframe when the animation ends "
                    
                                    }

                                ); // end of h2Ref.current.animate()

                                // ==============================
                                // p2
                                // ==============================

                                p2Ref.current.animate(

                                    [

                                        {
                                            opacity   : 0,
                                            transform : "translateY( 6.0rem )"
                                        }, 
                                        {
                                            opacity   : 1,
                                            transform : "translateX( 0 )"
                                        }

                                    ],
                                    {

                                        duration   : 400,
                                        easing     : "ease-out",
                                        delay      : 100,
                                        iterations : 1, // this is the default but leave for reference purposes
                                        fill       : "forwards" // this lets the " element retain the style values
                                        // from the last keyframe when the animation ends "
                    
                                    }

                                ); // end of p2Ref.current.animate()

                                // ==============================
                                // div3
                                // ==============================

                                div3Ref.current.animate(

                                    [

                                        {
                                            opacity   : 0,
                                            transform : "translateY( 6.0rem )"
                                        }, 
                                        {
                                            opacity   : 1,
                                            transform : "translateX( 0 )"
                                        }

                                    ],
                                    {

                                        duration   : 400,
                                        easing     : "ease-out",
                                        delay      : 200,
                                        iterations : 1, // this is the default but leave for reference purposes
                                        fill       : "forwards" // this lets the " element retain the style values
                                        // from the last keyframe when the animation ends "
                    
                                    }

                                ); // end of div3Ref.current.animate()

                                // ==============================
                                // question 1
                                // ==============================

                                question1Ref.current.animate(

                                    [

                                        {
                                            opacity   : 0,
                                            transform : "translateY( 6.0rem )"
                                        }, 
                                        {
                                            opacity   : 1,
                                            transform : "translateX( 0 )"
                                        }

                                    ],
                                    {

                                        duration   : 200,
                                        easing     : "ease-out",
                                        delay      : 300,
                                        iterations : 1, // this is the default but leave for reference purposes
                                        fill       : "forwards" // this lets the " element retain the style values
                                        // from the last keyframe when the animation ends "
                    
                                    }

                                ); // end of question1Ref.current.animate()

                                // ==============================
                                // question 2
                                // ==============================

                                question2Ref.current.animate(

                                    [

                                        {
                                            opacity   : 0,
                                            transform : "translateY( 6.0rem )"
                                        }, 
                                        {
                                            opacity   : 1,
                                            transform : "translateX( 0 )"
                                        }

                                    ],
                                    {

                                        duration   : 200,
                                        easing     : "ease-out",
                                        delay      : 300,
                                        iterations : 1, // this is the default but leave for reference purposes
                                        fill       : "forwards" // this lets the " element retain the style values
                                        // from the last keyframe when the animation ends "
                    
                                    }

                                ); // end of question2Ref.current.animate()

                                // ==============================
                                // question 3
                                // ==============================

                                question3Ref.current.animate(

                                    [

                                        {
                                            opacity   : 0,
                                            transform : "translateY( 6.0rem )"
                                        }, 
                                        {
                                            opacity   : 1,
                                            transform : "translateX( 0 )"
                                        }

                                    ],
                                    {

                                        duration   : 200,
                                        easing     : "ease-out",
                                        delay      : 300,
                                        iterations : 1, // this is the default but leave for reference purposes
                                        fill       : "forwards" // this lets the " element retain the style values
                                        // from the last keyframe when the animation ends "
                    
                                    }

                                ); // end of question3Ref.current.animate()

                                // ==============================
                                // question 4
                                // ==============================

                                question4Ref.current.animate(

                                    [

                                        {
                                            opacity   : 0,
                                            transform : "translateY( 6.0rem )"
                                        }, 
                                        {
                                            opacity   : 1,
                                            transform : "translateX( 0 )"
                                        }

                                    ],
                                    {

                                        duration   : 200,
                                        easing     : "ease-out",
                                        delay      : 300,
                                        iterations : 1, // this is the default but leave for reference purposes
                                        fill       : "forwards" // this lets the " element retain the style values
                                        // from the last keyframe when the animation ends "
                    
                                    }

                                ); // end of question4Ref.current.animate()

                                // ==============================
                                // question 5
                                // ==============================

                                question5Ref.current.animate(

                                    [

                                        {
                                            opacity   : 0,
                                            transform : "translateY( 6.0rem )"
                                        }, 
                                        {
                                            opacity   : 1,
                                            transform : "translateX( 0 )"
                                        }

                                    ],
                                    {

                                        duration   : 200,
                                        easing     : "ease-out",
                                        delay      : 300,
                                        iterations : 1, // this is the default but leave for reference purposes
                                        fill       : "forwards" // this lets the " element retain the style values
                                        // from the last keyframe when the animation ends "
                    
                                    }

                                ); // end of question5Ref.current.animate()

                                // ==============================
                                // question 6
                                // ==============================

                                question6Ref.current.animate(

                                    [

                                        {
                                            opacity   : 0,
                                            transform : "translateY( 6.0rem )"
                                        }, 
                                        {
                                            opacity   : 1,
                                            transform : "translateX( 0 )"
                                        }

                                    ],
                                    {

                                        duration   : 200,
                                        easing     : "ease-out",
                                        delay      : 300,
                                        iterations : 1, // this is the default but leave for reference purposes
                                        fill       : "forwards" // this lets the " element retain the style values
                                        // from the last keyframe when the animation ends "
                    
                                    }

                                ); // end of question6Ref.current.animate()

                                // ==============================
                                // question 7
                                // ==============================

                                question7Ref.current.animate(

                                    [

                                        {
                                            opacity   : 0,
                                            transform : "translateY( 6.0rem )"
                                        }, 
                                        {
                                            opacity   : 1,
                                            transform : "translateX( 0 )"
                                        }

                                    ],
                                    {

                                        duration   : 200,
                                        easing     : "ease-out",
                                        delay      : 300,
                                        iterations : 1, // this is the default but leave for reference purposes
                                        fill       : "forwards" // this lets the " element retain the style values
                                        // from the last keyframe when the animation ends "
                    
                                    }

                                ); // end of question7Ref.current.animate()

                            } // end of if ( browserWidth > 1728 )

                            // ==============================
                            // browserWidth > 1280 && browserWidth <= 1728
                            // ==============================

                            if (
                                wrapperRef.current &&
                                ( browserWidth > 1280 && browserWidth <= 1728 )
                            ) {

                                // ==============================
                                // h2 div
                                // ==============================

                                h2Ref.current.animate(

                                    [

                                        {
                                            opacity   : 0,
                                            transform : "translateY( 6.0rem )"
                                        }, 
                                        {
                                            opacity   : 1,
                                            transform : "translateX( 0 )"
                                        }

                                    ],
                                    {

                                        duration   : 400,
                                        easing     : "ease-out",
                                        delay      : 0,
                                        iterations : 1, // this is the default but leave for reference purposes
                                        fill       : "forwards" // this lets the " element retain the style values
                                        // from the last keyframe when the animation ends "
                    
                                    }

                                ); // end of h2Ref.current.animate()

                                // ==============================
                                // p2
                                // ==============================

                                p2Ref.current.animate(

                                    [

                                        {
                                            opacity   : 0,
                                            transform : "translateY( 6.0rem )"
                                        }, 
                                        {
                                            opacity   : 1,
                                            transform : "translateX( 0 )"
                                        }

                                    ],
                                    {

                                        duration   : 400,
                                        easing     : "ease-out",
                                        delay      : 100,
                                        iterations : 1, // this is the default but leave for reference purposes
                                        fill       : "forwards" // this lets the " element retain the style values
                                        // from the last keyframe when the animation ends "
                    
                                    }

                                ); // end of p2Ref.current.animate()

                                // ==============================
                                // div3
                                // ==============================

                                div3Ref.current.animate(

                                    [

                                        {
                                            opacity   : 0,
                                            transform : "translateY( 6.0rem )"
                                        }, 
                                        {
                                            opacity   : 1,
                                            transform : "translateX( 0 )"
                                        }

                                    ],
                                    {

                                        duration   : 400,
                                        easing     : "ease-out",
                                        delay      : 200,
                                        iterations : 1, // this is the default but leave for reference purposes
                                        fill       : "forwards" // this lets the " element retain the style values
                                        // from the last keyframe when the animation ends "
                    
                                    }

                                ); // end of div3Ref.current.animate()

                                // ==============================
                                // question 1
                                // ==============================

                                question1Ref.current.animate(

                                    [

                                        {
                                            opacity   : 0,
                                            transform : "translateY( 6.0rem )"
                                        }, 
                                        {
                                            opacity   : 1,
                                            transform : "translateX( 0 )"
                                        }

                                    ],
                                    {

                                        duration   : 400,
                                        easing     : "ease-out",
                                        delay      : 200,
                                        iterations : 1, // this is the default but leave for reference purposes
                                        fill       : "forwards" // this lets the " element retain the style values
                                        // from the last keyframe when the animation ends "
                    
                                    }

                                ); // end of question1Ref.current.animate()

                                // ==============================
                                // question 2
                                // ==============================

                                question2Ref.current.animate(

                                    [

                                        {
                                            opacity   : 0,
                                            transform : "translateY( 6.0rem )"
                                        }, 
                                        {
                                            opacity   : 1,
                                            transform : "translateX( 0 )"
                                        }

                                    ],
                                    {

                                        duration   : 200,
                                        easing     : "ease-out",
                                        delay      : 300,
                                        iterations : 1, // this is the default but leave for reference purposes
                                        fill       : "forwards" // this lets the " element retain the style values
                                        // from the last keyframe when the animation ends "
                    
                                    }

                                ); // end of question2Ref.current.animate()

                                // ==============================
                                // question 3
                                // ==============================

                                question3Ref.current.animate(

                                    [

                                        {
                                            opacity   : 0,
                                            transform : "translateY( 6.0rem )"
                                        }, 
                                        {
                                            opacity   : 1,
                                            transform : "translateX( 0 )"
                                        }

                                    ],
                                    {

                                        duration   : 200,
                                        easing     : "ease-out",
                                        delay      : 300,
                                        iterations : 1, // this is the default but leave for reference purposes
                                        fill       : "forwards" // this lets the " element retain the style values
                                        // from the last keyframe when the animation ends "
                    
                                    }

                                ); // end of question3Ref.current.animate()

                                // ==============================
                                // question 4
                                // ==============================

                                question4Ref.current.animate(

                                    [

                                        {
                                            opacity   : 0,
                                            transform : "translateY( 6.0rem )"
                                        }, 
                                        {
                                            opacity   : 1,
                                            transform : "translateX( 0 )"
                                        }

                                    ],
                                    {

                                        duration   : 200,
                                        easing     : "ease-out",
                                        delay      : 300,
                                        iterations : 1, // this is the default but leave for reference purposes
                                        fill       : "forwards" // this lets the " element retain the style values
                                        // from the last keyframe when the animation ends "
                    
                                    }

                                ); // end of question4Ref.current.animate()

                                // ==============================
                                // question 5
                                // ==============================

                                question5Ref.current.animate(

                                    [

                                        {
                                            opacity   : 0,
                                            transform : "translateY( 6.0rem )"
                                        }, 
                                        {
                                            opacity   : 1,
                                            transform : "translateX( 0 )"
                                        }

                                    ],
                                    {

                                        duration   : 200,
                                        easing     : "ease-out",
                                        delay      : 300,
                                        iterations : 1, // this is the default but leave for reference purposes
                                        fill       : "forwards" // this lets the " element retain the style values
                                        // from the last keyframe when the animation ends "
                    
                                    }

                                ); // end of question5Ref.current.animate()

                                // ==============================
                                // question 6
                                // ==============================

                                question6Ref.current.animate(

                                    [

                                        {
                                            opacity   : 0,
                                            transform : "translateY( 6.0rem )"
                                        }, 
                                        {
                                            opacity   : 1,
                                            transform : "translateX( 0 )"
                                        }

                                    ],
                                    {

                                        duration   : 200,
                                        easing     : "ease-out",
                                        delay      : 300,
                                        iterations : 1, // this is the default but leave for reference purposes
                                        fill       : "forwards" // this lets the " element retain the style values
                                        // from the last keyframe when the animation ends "
                    
                                    }

                                ); // end of question6Ref.current.animate()

                                // ==============================
                                // question 7
                                // ==============================

                                question7Ref.current.animate(

                                    [

                                        {
                                            opacity   : 0,
                                            transform : "translateY( 6.0rem )"
                                        }, 
                                        {
                                            opacity   : 1,
                                            transform : "translateX( 0 )"
                                        }

                                    ],
                                    {

                                        duration   : 200,
                                        easing     : "ease-out",
                                        delay      : 300,
                                        iterations : 1, // this is the default but leave for reference purposes
                                        fill       : "forwards" // this lets the " element retain the style values
                                        // from the last keyframe when the animation ends "
                    
                                    }

                                ); // end of question7Ref.current.animate()

                            } // end of if ( browserWidth > 1280 && browserWidth <= 1728 )

                            // ==============================
                            // browserWidth > 768 && browserWidth <= 1280
                            // ==============================

                            if (
                                wrapperRef.current &&
                                ( browserWidth > 768 && browserWidth <= 1280 )
                            ) {

                                // ==============================
                                // h2 div
                                // ==============================

                                h2Ref.current.animate(

                                    [

                                        {
                                            opacity   : 0,
                                            transform : "translateY( 6.0rem )"
                                        }, 
                                        {
                                            opacity   : 1,
                                            transform : "translateY( 0 )"
                                        }

                                    ],
                                    {

                                        duration   : 400,
                                        easing     : "ease-out",
                                        delay      : 0,
                                        iterations : 1, // this is the default but leave for reference purposes
                                        fill       : "forwards" // this lets the " element retain the style values
                                        // from the last keyframe when the animation ends "
                    
                                    }

                                ); // end of h2Ref.current.animate()

                                // ==============================
                                // p2
                                // ==============================

                                p2Ref.current.animate(

                                    [

                                        {
                                            opacity   : 0,
                                            transform : "translateY( 6.0rem )"
                                        }, 
                                        {
                                            opacity   : 1,
                                            transform : "translateY( 0 )"
                                        }

                                    ],
                                    {

                                        duration   : 400,
                                        easing     : "ease-out",
                                        delay      : 100,
                                        iterations : 1, // this is the default but leave for reference purposes
                                        fill       : "forwards" // this lets the " element retain the style values
                                        // from the last keyframe when the animation ends "
                    
                                    }

                                ); // end of p2Ref.current.animate()

                                // ==============================
                                // div3
                                // ==============================

                                div3Ref.current.animate(

                                    [

                                        {
                                            opacity   : 0,
                                            transform : "translateY( 6.0rem )"
                                        }, 
                                        {
                                            opacity   : 1,
                                            transform : "translateX( 0 )"
                                        }

                                    ],
                                    {

                                        duration   : 400,
                                        easing     : "ease-out",
                                        delay      : 200,
                                        iterations : 1, // this is the default but leave for reference purposes
                                        fill       : "forwards" // this lets the " element retain the style values
                                        // from the last keyframe when the animation ends "
                    
                                    }

                                ); // end of div3Ref.current.animate()

                                // ==============================
                                // question 1
                                // ==============================

                                question1Ref.current.animate(

                                    [

                                        {
                                            opacity   : 0,
                                            transform : "translateY( 6.0rem )"
                                        }, 
                                        {
                                            opacity   : 1,
                                            transform : "translateY( 0 )"
                                        }

                                    ],
                                    {

                                        duration   : 400,
                                        easing     : "ease-out",
                                        delay      : 200,
                                        iterations : 1, // this is the default but leave for reference purposes
                                        fill       : "forwards" // this lets the " element retain the style values
                                        // from the last keyframe when the animation ends "
                    
                                    }

                                ); // end of question1Ref.current.animate()

                                // ==============================
                                // question 2
                                // ==============================

                                question2Ref.current.animate(

                                    [

                                        {
                                            opacity   : 0,
                                            transform : "translateY( 6.0rem )"
                                        }, 
                                        {
                                            opacity   : 1,
                                            transform : "translateX( 0 )"
                                        }

                                    ],
                                    {

                                        duration   : 200,
                                        easing     : "ease-out",
                                        delay      : 300,
                                        iterations : 1, // this is the default but leave for reference purposes
                                        fill       : "forwards" // this lets the " element retain the style values
                                        // from the last keyframe when the animation ends "
                    
                                    }

                                ); // end of question2Ref.current.animate()

                                // ==============================
                                // question 3
                                // ==============================

                                question3Ref.current.animate(

                                    [

                                        {
                                            opacity   : 0,
                                            transform : "translateY( 6.0rem )"
                                        }, 
                                        {
                                            opacity   : 1,
                                            transform : "translateX( 0 )"
                                        }

                                    ],
                                    {

                                        duration   : 200,
                                        easing     : "ease-out",
                                        delay      : 300,
                                        iterations : 1, // this is the default but leave for reference purposes
                                        fill       : "forwards" // this lets the " element retain the style values
                                        // from the last keyframe when the animation ends "
                    
                                    }

                                ); // end of question3Ref.current.animate()

                                // ==============================
                                // question 4
                                // ==============================

                                question4Ref.current.animate(

                                    [

                                        {
                                            opacity   : 0,
                                            transform : "translateY( 6.0rem )"
                                        }, 
                                        {
                                            opacity   : 1,
                                            transform : "translateX( 0 )"
                                        }

                                    ],
                                    {

                                        duration   : 200,
                                        easing     : "ease-out",
                                        delay      : 300,
                                        iterations : 1, // this is the default but leave for reference purposes
                                        fill       : "forwards" // this lets the " element retain the style values
                                        // from the last keyframe when the animation ends "
                    
                                    }

                                ); // end of question4Ref.current.animate()

                                // ==============================
                                // question 5
                                // ==============================

                                question5Ref.current.animate(

                                    [

                                        {
                                            opacity   : 0,
                                            transform : "translateY( 6.0rem )"
                                        }, 
                                        {
                                            opacity   : 1,
                                            transform : "translateX( 0 )"
                                        }

                                    ],
                                    {

                                        duration   : 200,
                                        easing     : "ease-out",
                                        delay      : 300,
                                        iterations : 1, // this is the default but leave for reference purposes
                                        fill       : "forwards" // this lets the " element retain the style values
                                        // from the last keyframe when the animation ends "
                    
                                    }

                                ); // end of question5Ref.current.animate()

                                // ==============================
                                // question 6
                                // ==============================

                                question6Ref.current.animate(

                                    [

                                        {
                                            opacity   : 0,
                                            transform : "translateY( 6.0rem )"
                                        }, 
                                        {
                                            opacity   : 1,
                                            transform : "translateX( 0 )"
                                        }

                                    ],
                                    {

                                        duration   : 200,
                                        easing     : "ease-out",
                                        delay      : 300,
                                        iterations : 1, // this is the default but leave for reference purposes
                                        fill       : "forwards" // this lets the " element retain the style values
                                        // from the last keyframe when the animation ends "
                    
                                    }

                                ); // end of question6Ref.current.animate()

                                // ==============================
                                // question 7
                                // ==============================

                                question7Ref.current.animate(

                                    [

                                        {
                                            opacity   : 0,
                                            transform : "translateY( 6.0rem )"
                                        }, 
                                        {
                                            opacity   : 1,
                                            transform : "translateX( 0 )"
                                        }

                                    ],
                                    {

                                        duration   : 200,
                                        easing     : "ease-out",
                                        delay      : 300,
                                        iterations : 1, // this is the default but leave for reference purposes
                                        fill       : "forwards" // this lets the " element retain the style values
                                        // from the last keyframe when the animation ends "
                    
                                    }

                                ); // end of question7Ref.current.animate()

                            } // end of if ( browserWidth > 768 && browserWidth <= 1280 )

                            // ==============================
                            // browserWidth <= 768
                            // ==============================

                            if (
                                wrapperRef.current &&
                                ( browserWidth <= 768 )
                            ) {

                                // ==============================
                                // h2 div
                                // ==============================

                                h2Ref.current.animate(

                                    [

                                        {
                                            opacity   : 0,
                                            transform : "translateY( 4.0rem )"
                                        }, 
                                        {
                                            opacity   : 1,
                                            transform : "translateY( 0 )"
                                        }

                                    ],
                                    {

                                        duration   : 400,
                                        easing     : "ease-out",
                                        delay      : 0,
                                        iterations : 1, // this is the default but leave for reference purposes
                                        fill       : "forwards" // this lets the " element retain the style values
                                        // from the last keyframe when the animation ends "
                    
                                    }

                                ); // end of h2Ref.current.animate()

                                // ==============================
                                // p2
                                // ==============================

                                p2Ref.current.animate(

                                    [

                                        {
                                            opacity   : 0,
                                            transform : "translateY( 4.0rem )"
                                        }, 
                                        {
                                            opacity   : 1,
                                            transform : "translateY( 0 )"
                                        }

                                    ],
                                    {

                                        duration   : 400,
                                        easing     : "ease-out",
                                        delay      : 100,
                                        iterations : 1, // this is the default but leave for reference purposes
                                        fill       : "forwards" // this lets the " element retain the style values
                                        // from the last keyframe when the animation ends "
                    
                                    }

                                ); // end of p2Ref.current.animate()

                                // ==============================
                                // div3
                                // ==============================

                                div3Ref.current.animate(

                                    [

                                        {
                                            opacity   : 0,
                                            transform : "translateY( 4.0rem )"
                                        }, 
                                        {
                                            opacity   : 1,
                                            transform : "translateX( 0 )"
                                        }

                                    ],
                                    {

                                        duration   : 400,
                                        easing     : "ease-out",
                                        delay      : 200,
                                        iterations : 1, // this is the default but leave for reference purposes
                                        fill       : "forwards" // this lets the " element retain the style values
                                        // from the last keyframe when the animation ends "
                    
                                    }

                                ); // end of div3Ref.current.animate()

                                // ==============================
                                // question 1
                                // ==============================

                                question1Ref.current.animate(

                                    [

                                        {
                                            opacity   : 0,
                                            transform : "translateY( 4.0rem )"
                                        }, 
                                        {
                                            opacity   : 1,
                                            transform : "translateY( 0 )"
                                        }

                                    ],
                                    {

                                        duration   : 400,
                                        easing     : "ease-out",
                                        delay      : 200,
                                        iterations : 1, // this is the default but leave for reference purposes
                                        fill       : "forwards" // this lets the " element retain the style values
                                        // from the last keyframe when the animation ends "
                    
                                    }

                                ); // end of question1Ref.current.animate()

                                // ==============================
                                // question 2
                                // ==============================

                                question2Ref.current.animate(

                                    [

                                        {
                                            opacity   : 0,
                                            transform : "translateY( 4.0rem )"
                                        }, 
                                        {
                                            opacity   : 1,
                                            transform : "translateX( 0 )"
                                        }

                                    ],
                                    {

                                        duration   : 200,
                                        easing     : "ease-out",
                                        delay      : 300,
                                        iterations : 1, // this is the default but leave for reference purposes
                                        fill       : "forwards" // this lets the " element retain the style values
                                        // from the last keyframe when the animation ends "
                    
                                    }

                                ); // end of question2Ref.current.animate()

                                // ==============================
                                // question 3
                                // ==============================

                                question3Ref.current.animate(

                                    [

                                        {
                                            opacity   : 0,
                                            transform : "translateY( 4.0rem )"
                                        }, 
                                        {
                                            opacity   : 1,
                                            transform : "translateX( 0 )"
                                        }

                                    ],
                                    {

                                        duration   : 200,
                                        easing     : "ease-out",
                                        delay      : 300,
                                        iterations : 1, // this is the default but leave for reference purposes
                                        fill       : "forwards" // this lets the " element retain the style values
                                        // from the last keyframe when the animation ends "
                    
                                    }

                                ); // end of question3Ref.current.animate()

                                // ==============================
                                // question 4
                                // ==============================

                                question4Ref.current.animate(

                                    [

                                        {
                                            opacity   : 0,
                                            transform : "translateY( 4.0rem )"
                                        }, 
                                        {
                                            opacity   : 1,
                                            transform : "translateX( 0 )"
                                        }

                                    ],
                                    {

                                        duration   : 200,
                                        easing     : "ease-out",
                                        delay      : 300,
                                        iterations : 1, // this is the default but leave for reference purposes
                                        fill       : "forwards" // this lets the " element retain the style values
                                        // from the last keyframe when the animation ends "
                    
                                    }

                                ); // end of question4Ref.current.animate()

                                // ==============================
                                // question 5
                                // ==============================

                                question5Ref.current.animate(

                                    [

                                        {
                                            opacity   : 0,
                                            transform : "translateY( 4.0rem )"
                                        }, 
                                        {
                                            opacity   : 1,
                                            transform : "translateX( 0 )"
                                        }

                                    ],
                                    {

                                        duration   : 200,
                                        easing     : "ease-out",
                                        delay      : 300,
                                        iterations : 1, // this is the default but leave for reference purposes
                                        fill       : "forwards" // this lets the " element retain the style values
                                        // from the last keyframe when the animation ends "
                    
                                    }

                                ); // end of question5Ref.current.animate()

                                // ==============================
                                // question 6
                                // ==============================

                                question6Ref.current.animate(

                                    [

                                        {
                                            opacity   : 0,
                                            transform : "translateY( 4.0rem )"
                                        }, 
                                        {
                                            opacity   : 1,
                                            transform : "translateX( 0 )"
                                        }

                                    ],
                                    {

                                        duration   : 200,
                                        easing     : "ease-out",
                                        delay      : 300,
                                        iterations : 1, // this is the default but leave for reference purposes
                                        fill       : "forwards" // this lets the " element retain the style values
                                        // from the last keyframe when the animation ends "
                    
                                    }

                                ); // end of question6Ref.current.animate()

                                // ==============================
                                // question 7
                                // ==============================

                                question7Ref.current.animate(

                                    [

                                        {
                                            opacity   : 0,
                                            transform : "translateY( 4.0rem )"
                                        }, 
                                        {
                                            opacity   : 1,
                                            transform : "translateX( 0 )"
                                        }

                                    ],
                                    {

                                        duration   : 200,
                                        easing     : "ease-out",
                                        delay      : 300,
                                        iterations : 1, // this is the default but leave for reference purposes
                                        fill       : "forwards" // this lets the " element retain the style values
                                        // from the last keyframe when the animation ends "
                    
                                    }

                                ); // end of question7Ref.current.animate()

                            } // end of if ( browserWidth <= 768 )

                            // ==============================
                            // end of animation
                            // ==============================

                        } // end of if ( entry.boundingClientRect.top > 0 ) {}

                        // once the observation happens then we want to unobserve the DOM
                        // element
                        servicesObserver.unobserve( wrapperRef.current );

                    } // end of if

                } ) // end of entries.forEach()

            }, // end of function( entries, servicesObserver )

            servicesOptions // the second argument

        ); // end of new IntersectionObserver()

        // let's have the observer observe our selected DOM element and then do something
        // once the DOM element enters the viewport and remember the criteria for when a
        // DOM element enters the viewport or triggers entry.isIntersecting is determined
        // by the options object above
        servicesObserver.observe( wrapperRef.current );

        // ==============================
        // end of intersection observer
        // ==============================

    }, [] ); // end of useEffect 1

    // ==============================
    // useEffect 2
    // ==============================

    // ==============================
    // make sure the open question content resizes when we switch screen sizes
    // ==============================

    useEffect( () => {

        // the handleResize function
        const handleResize = () => {

            // find the open answer and resize it to its new height
            const openP = wrapperRef.current.querySelector( `.${ styles.open } p` );

            // if we have an open answer then resize it to its new height
            if ( openP ) {
                
                openP.style.maxHeight = openP.scrollHeight + 'px';

            } // end of if

        }; // end of handleResize()

        // run handleResize on the resize event
        window.addEventListener( 'resize', handleResize );

        // remove the listener when the component unmounts
        return () => window.removeEventListener( 'resize', handleResize );

    }, [] ); // end of useEffect 2

    // ==============================
    // useLoader();
    // ==============================

    // ==============================
    // useFrame();
    // ==============================

    // ==============================
    // functions
    // ==============================

    // ==============================
    // handleClick function
    // ==============================

    function handleClick( e ) {

        // find the question that's already open ( null if none )
        const openQuestion = e.currentTarget.parentElement.querySelector( `.${ styles.open }` );

        // close the other open question
        if ( openQuestion && openQuestion !== e.currentTarget ) {

            // remove the open class
            openQuestion.classList.remove( styles.open );
            // collapse its answer
            openQuestion.querySelector( 'p' ).style.maxHeight = '0';
    
        } // end of if
    
        // open or close the clicked question
        e.currentTarget.classList.toggle( styles.open );

        // get the clicked question's answer
        const p = e.currentTarget.querySelector( 'p' );
    
        // if open, set the answer to its exact height, otherwise collapse it
        p.style.maxHeight = e.currentTarget.classList.contains( styles.open ) ? p.scrollHeight + 'px' : '0';

    } // end of handleClick


    return (

        // ==============================
        // container
        // ==============================

        <div className={ styles.faqsHomeContainer } id="faqs-home">

            {
                /*
                    // ==============================
                    // container > div 1 ( wrapper div )
                    // ==============================
                */
            }
            <div
                ref={ wrapperRef }
            >

                <h2
                    ref={ h2Ref }
                >
                    Frequently Asked Questions<span style={ { color : 'var( --green-23-9 )' } }></span>
                </h2>

                <p 
                    ref={ p2Ref }
                >
                    Have more questions? Our team is happy to walk you through the process
                    over the phone — no pressure, just straight answers.
                </p>
                
                <div
                    ref={ div3Ref }
                >
                    <a
                        href="tel:385-425-2299"
                        target="_blank"
                        suppressHydrationWarning
                    >
                        {
                            /*
                                // ==============================
                                // wrap the number in html entities in order to remove the
                                // blue phone number color from iPad and iPhone
                                // ==============================
                            */
                        }
                        <MdOutlinePhoneAndroid style={ { verticalAlign: '-6.5px', fontSize: '2.50rem', margin: '0 1.0rem 0 0' } } />&#40;385&#41; 425&#45;2299
                    </a>
                </div>

                {
                    /*
                        // ==============================
                        // container > div 1 ( wrapper div ) > div 4 ( wrapper div for the questions )
                        // ==============================
                    */
                }
                <div>

                    <div
                        ref={ question1Ref }
                        onClick={ handleClick }
                    >

                        <h6>Are you licensed and insured?</h6>
                        <span>
                            <FaPlus />
                        </span>
                        <p>
                            Yes. Utah Decks & Pergolas is fully licensed and insured. Your home and
                            your project are protected from the first day of construction to the
                            final walkthrough.
                        </p>

                    </div>

                    <div
                        ref={ question2Ref }
                        onClick={ handleClick }
                    >

                        <h6>Do you offer free estimates?</h6>
                        <span>
                            <FaPlus />
                        </span>
                        <p>
                            Yes. We&apos;ll come out, look at your space or your
                            existing deck, talk through what you want, and give you
                            a written estimate at no cost.
                        </p>

                    </div>

                    <div
                        ref={ question3Ref }
                        onClick={ handleClick }
                    >

                        <h6>How much does a new deck cost?</h6>
                        <span>
                            <FaPlus />
                        </span>
                        <p>
                            It depends on size, height, materials, and railings. Your free
                            estimate gives you an exact price, with no surprises.
                        </p>

                    </div>


                    <div
                        ref={ question4Ref }
                        onClick={ handleClick }
                    >

                        <h6>Do you offer financing?</h6>
                        <span>
                            <FaPlus />
                        </span>
                        <p>
                            Yes. We offer financing so you can build the deck or pergola you
                            want now and pay over time. Ask about payment options during
                            your free estimate, and we&apos;ll walk you through them.
                        </p>

                    </div>

                    <div
                        ref={ question5Ref }
                        onClick={ handleClick }
                    >

                        <h6>Do I need a permit for my deck?</h6>
                        <span>
                            <FaPlus />
                        </span>
                        <p>
                            Most new decks and many repairs in Utah need a permit. We pull
                            and manage the permits for you, so you don&apos;t have to deal
                            with the city.
                        </p>

                    </div>

                    <div
                        ref={ question6Ref }
                        onClick={ handleClick }
                    >

                        <h6>How long does a deck take to build?</h6>
                        <span>
                            <FaPlus />
                        </span>
                        <p>
                            Most decks take 1&ndash;2 weeks once construction starts. We&apos;ll
                            give you a clear start date and timeline before work begins.
                        </p>

                    </div>

                    <div
                        ref={ question7Ref }
                        onClick={ handleClick }
                    >

                        <h6>Do you guarantee your work?</h6>
                        <span>
                            <FaPlus />
                        </span>
                        <p>
                            Yes. Every project comes with a 2-year workmanship warranty.
                        </p>

                    </div>

                </div>

            </div>

            {
                /*
                    // ==============================
                    // container > div 2 ( animating backgrounds )
                    // ==============================
                */
            }
            {
                /*
                    <AnimatingGradientBackground />
                    <CircleComponent />
                */
            }
            <div>
                
                <AnimatingGradientBackground />

            </div>

            {
                /*
                    // ==============================
                    // container > div 3 ( animating backgrounds )
                    // ==============================
                */
            }
            <div>
                
                <AnimatingGradientBackground2 />

            </div>

        </div>

    );

} // end of FaqsHomeComponent

