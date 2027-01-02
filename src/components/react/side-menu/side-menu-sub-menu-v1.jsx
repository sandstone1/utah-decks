



// let's surround the anchor tags with the Link component and then add the href attribute
// to each Link component and then inside the Link component we have the anchor tags

// import in Fragment and the useCallback, useEffect, useRef, useState hooks
import { Fragment, useCallback, useEffect, useRef, useState } from 'react';
// import in navigate from 'astro:transitions/client
import { navigate } from 'astro:transitions/client';
// import in Font Awesome home icon
import { FaHome } from 'react-icons/fa';
// import in Font Awesome hammer icon
import { FaHammer } from "react-icons/fa6";
// import in Three.js icon
import { TbBrandThreejs } from "react-icons/tb";
// import in Font Awesome address card icon
import { FaAddressCard } from 'react-icons/fa';
// import in Font Awesome address space icon
import { FaSpaceAwesome } from "react-icons/fa6";
// import in Font Awesome camera
import { FaCamera } from "react-icons/fa";
// import in IcoMoon cube
import { IoCube } from "react-icons/io5";
// import in Font Awesome wrench icon
import { FaWrench } from "react-icons/fa6";
// import in Font Awesome pencil ruler icon
import { FaPenRuler } from "react-icons/fa6";
// import in the Font Awesome calendar check icon
import { FaRegCalendarCheck } from "react-icons/fa6";
// import in the Feather layer outline icon
import { FiLayers } from "react-icons/fi";
// import in our stylesheet
import styles from './side-menu-sub-menu-v1.module.scss';




// pass down the resetShowSideMenu and showSideMenu properties from the nav component
// ( parent component )
export default function SideMenuComponent( { resetShowSideMenu, showSideMenu } ) {

    // ==============================
    // component state
    // ==============================

    // remember this initial state can be updated by using client side data fetching as
    // needed

    // remember we don't need to set component level state in order to see the data in the
    // page source; however, it makes sense to set component level state if we will use
    // client side data fetching to update the data as needed

    // set component level state
    const [ notInitialPageLoad, setNotInitialPageLoad ] = useState( false );
    const [ isServicesOpen, setIsServicesOpen ]         = useState( false );

    // ==============================
    // zustand state
    // ==============================

    // ==============================
    // destructure props
    // ==============================

    // ==============================
    // define variables
    // ==============================

    // use browserWidth inside the useEffect hook below
    let browserWidth;
    const side_menu_cross_fade_duration = 300;

    // ==============================
    // useRef();
    // ==============================

    // use the useRef(); hook to create a reference to a DOM element and let's start by
    // initializing two useRef variables
    const sideMenuContainerRef = useRef();
    const backgroundOverlayRef = useRef();

    // ==============================
    // useSession();
    // ==============================

    // ==============================
    // functions
    // ==============================

    // remember, in this case, we needed to define the handleClickOutside function
    // and the handleKeyPress function before the useEffect hook below; otherwise,
    // we run into initialization errors

    // ==============================
    // handleClickOutside function
    // ==============================

    const handleClickOutside = useCallback( ( e ) => {

        // if the user clicks outside the side menu container then close the side menu
        if (

            sideMenuContainerRef.current &&
            !sideMenuContainerRef.current.contains( e.target )

        ) {

            // call resetShowSideMenu and this will change the showSideMenu state in the
            // nav.js file, thereby closing the side menu
            resetShowSideMenu();

        } // end of if

    }, [ resetShowSideMenu ] ); // end of handleClickOutside

    // ==============================
    // handleKeyPress function
    // ==============================

    const handleKeyPress = useCallback( ( e ) => {
        
        // had to disable the Space Bar key since it was causing the page to move downward
        if ( e.key === " " ) {

            e.preventDefault();

        } // end of if

        // if the escape key is pressed then close the side menu
        if ( e.key === "Escape" ) {
    
            // call resetShowSideMenu and this will change the showSideMenu state in the
            // nav.js file, thereby closing the side menu
            resetShowSideMenu();

        } // end of if

    }, [ resetShowSideMenu ] ); // end of handleKeyPress

    // ==============================
    // useEffect();
    // ==============================

    // ==============================
    // useEffect(); 1
    // ==============================

    // the useEffect hook will run after the initial page load ( this initial page load
    // will show the showSideMenu state as being false and will trigger the code below )
    // and then the useEffect hook will be called each time the showSideMenu states
    // changes 
    useEffect( () => {

        // ==============================
        // code block 1
        // ==============================

        // ==============================
        // calculate the browser width
        // ==============================

        // get the browser width so that I can change the side menu width based on the
        // window size
        browserWidth = window.innerWidth;

        // ==============================
        // code block 2
        // ==============================

        // ==============================
        // use the web animations API to animate the side menu
        // ==============================

        // ==============================
        // notes : remember, the great thing about using the web animations api is that
        // I no longer need to use the 100ms setTimeout function in order to be able
        // to open and close the side menu
        // ==============================

        // ==============================
        // 1376
        // ==============================

        // ==============================
        // browser width is less than or equal to 1376px and showSideMenu is true
        // ==============================

        if ( 
            backgroundOverlayRef.current &&
            sideMenuContainerRef.current &&
            showSideMenu &&
            ( browserWidth <= 1376 && browserWidth > 1280 )
        ) {

            // side menu
            sideMenuContainerRef.current.animate(

                [

                    {
                        visibility : "hidden",
                        width      : '35vw',
                        transform  : "translateX( 35vw )" // the side menu starts off the screen
                        // to the right by 35vw
                    }, 
                    {
                        visibility : "visible",
                        width      : '35vw',
                        transform  : "translateX( 0 )" // this moves the side menu to the left by
                        // 35vw, thereby filling the viewport with the side menu
                    }
    
                ],
                {

                    duration   : side_menu_cross_fade_duration,
                    easing     : "ease-out",
                    delay      : 0,
                    iterations : 1, // this is the default but leave for reference purposes
                    fill       : "forwards" // this lets the " element retain the style values
                    // from the last keyframe when the animation ends "

                }

            ); // end of sideMenuContainerRef.current.animate()

            // background overlay
            backgroundOverlayRef.current.animate(

                [
    
                    {
                        visibility : "hidden",
                        opacity    : 0
                    }, 
                    {
                        visibility : "visible",
                        opacity    : 1
                    }

                ],
                {

                    duration   : side_menu_cross_fade_duration, // match the slide open duration so that we can fade in the
                    // background overlay
                    easing     : "ease-out",
                    delay      : 0,
                    iterations : 1, // this is the default but leave for reference purposes
                    fill       : "forwards" // this lets the " element retain the style values
                    // from the last keyframe when the animation ends "

                }

            ); // end of backgroundOverlayRef.current.animate()

            // see notes below for details on this state value
            setNotInitialPageLoad( true );

        } // end of if

        // ==============================
        // 1280
        // ==============================

        // ==============================
        // browser width is less than or equal to 1280px and showSideMenu is true
        // ==============================

        if ( 
            backgroundOverlayRef.current &&
            sideMenuContainerRef.current &&
            showSideMenu &&
            ( browserWidth <= 1280 && browserWidth > 1032 )
        ) {

            // side menu
            sideMenuContainerRef.current.animate(

                [

                    {
                        visibility : "hidden",
                        width      : '42vw',
                        transform  : "translateX( 42vw )" // the side menu starts off the screen
                        // to the right by 42vw
                    }, 
                    {
                        visibility : "visible",
                        width      : '42vw',
                        transform  : "translateX( 0 )" // this moves the side menu to the left by
                        // 32vw, thereby filling the viewport with the side menu
                    }
    
                ],
                {

                    duration   : side_menu_cross_fade_duration,
                    easing     : "ease-out",
                    delay      : 0,
                    iterations : 1, // this is the default but leave for reference purposes
                    fill       : "forwards" // this lets the " element retain the style values
                    // from the last keyframe when the animation ends "

                }

            ); // end of sideMenuContainerRef.current.animate()

            // background overlay
            backgroundOverlayRef.current.animate(

                [
    
                    {
                        visibility : "hidden",
                        opacity    : 0
                    }, 
                    {
                        visibility : "visible",
                        opacity    : 1
                    }

                ],
                {

                    duration   : side_menu_cross_fade_duration, // match the slide open duration so that we can fade in the
                    // background overlay
                    easing     : "ease-out",
                    delay      : 0,
                    iterations : 1, // this is the default but leave for reference purposes
                    fill       : "forwards" // this lets the " element retain the style values
                    // from the last keyframe when the animation ends "

                }

            ); // end of backgroundOverlayRef.current.animate()

            // see notes below for details on this state value
            setNotInitialPageLoad( true );

        } // end of if

        // ==============================
        // 1032
        // ==============================

        // ==============================
        // browser width is less than or equal to 1032px and showSideMenu is true
        // ==============================

        if ( 
            backgroundOverlayRef.current &&
            sideMenuContainerRef.current &&
            showSideMenu &&
            ( browserWidth <= 1032 && browserWidth > 920 )
        ) {

            // side menu
            sideMenuContainerRef.current.animate(

                [

                    {
                        visibility : "hidden",
                        width      : '42vw',
                        transform  : "translateX( 42vw )" // the side menu starts off the screen
                        // to the right by 42vw
                    }, 
                    {
                        visibility : "visible",
                        width      : '42vw',
                        transform  : "translateX( 0 )" // this moves the side menu to the left by
                        // 38vw, thereby filling the viewport with the side menu
                    }
    
                ],
                {

                    duration   : side_menu_cross_fade_duration,
                    easing     : "ease-out",
                    delay      : 0,
                    iterations : 1, // this is the default but leave for reference purposes
                    fill       : "forwards" // this lets the " element retain the style values
                    // from the last keyframe when the animation ends "

                }

            ); // end of sideMenuContainerRef.current.animate()

            // background overlay
            backgroundOverlayRef.current.animate(

                [
    
                    {
                        visibility : "hidden",
                        opacity    : 0
                    }, 
                    {
                        visibility : "visible",
                        opacity    : 1
                    }

                ],
                {

                    duration   : side_menu_cross_fade_duration, // match the slide open duration so that we can fade in the
                    // background overlay
                    easing     : "ease-out",
                    delay      : 0,
                    iterations : 1, // this is the default but leave for reference purposes
                    fill       : "forwards" // this lets the " element retain the style values
                    // from the last keyframe when the animation ends "

                }

            ); // end of backgroundOverlayRef.current.animate()

            // see notes below for details on this state value
            setNotInitialPageLoad( true );

        } // end of if

        // ==============================
        // 920
        // ==============================

        // ==============================
        // browser width is less than or equal to 920px and showSideMenu is true
        // ==============================

        if ( 
            backgroundOverlayRef.current &&
            sideMenuContainerRef.current &&
            showSideMenu &&
            ( browserWidth <= 920 && browserWidth > 768 )
        ) {

            // side menu
            sideMenuContainerRef.current.animate(

                [

                    {
                        visibility : "hidden",
                        width      : '50vw',
                        transform  : "translateX( 50vw )" // the side menu starts off the screen
                        // to the right by 50vw
                    }, 
                    {
                        visibility : "visible",
                        width      : '50vw',
                        transform  : "translateX( 0 )" // this moves the side menu to the left by
                        // 44vw, thereby filling the viewport with the side menu
                    }
    
                ],
                {

                    duration   : side_menu_cross_fade_duration,
                    easing     : "ease-out",
                    delay      : 0,
                    iterations : 1, // this is the default but leave for reference purposes
                    fill       : "forwards" // this lets the " element retain the style values
                    // from the last keyframe when the animation ends "

                }

            ); // end of sideMenuContainerRef.current.animate()

            // background overlay
            backgroundOverlayRef.current.animate(

                [
    
                    {
                        visibility : "hidden",
                        opacity    : 0
                    }, 
                    {
                        visibility : "visible",
                        opacity    : 1
                    }

                ],
                {

                    duration   : side_menu_cross_fade_duration, // match the slide open duration so that we can fade in the
                    // background overlay
                    easing     : "ease-out",
                    delay      : 0,
                    iterations : 1, // this is the default but leave for reference purposes
                    fill       : "forwards" // this lets the " element retain the style values
                    // from the last keyframe when the animation ends "

                }

            ); // end of backgroundOverlayRef.current.animate()

            // see notes below for details on this state value
            setNotInitialPageLoad( true );

        } // end of if

        // ==============================
        // 768
        // ==============================

        // ==============================
        // browser width is less than or equal to 768px and showSideMenu is true
        // ==============================

        if ( 
            backgroundOverlayRef.current &&
            sideMenuContainerRef.current &&
            showSideMenu &&
            ( browserWidth <= 768 && browserWidth > 620 )
        ) {

            // side menu
            sideMenuContainerRef.current.animate(

                [

                    {
                        visibility : "hidden",
                        width      : '60vw',
                        transform  : "translateX( 60vw )" // the side menu starts off the screen
                        // to the right by 60vw
                    }, 
                    {
                        visibility : "visible",
                        width      : '60vw',
                        transform  : "translateX( 0 )" // this moves the side menu to the left by
                        // 55vw, thereby filling the viewport with the side menu
                    }
    
                ],
                {

                    duration   : side_menu_cross_fade_duration,
                    easing     : "ease-out",
                    delay      : 0,
                    iterations : 1, // this is the default but leave for reference purposes
                    fill       : "forwards" // this lets the " element retain the style values
                    // from the last keyframe when the animation ends "

                }

            ); // end of sideMenuContainerRef.current.animate()

            // background overlay
            backgroundOverlayRef.current.animate(

                [
    
                    {
                        visibility : "hidden",
                        opacity    : 0
                    }, 
                    {
                        visibility : "visible",
                        opacity    : 1
                    }

                ],
                {

                    duration   : side_menu_cross_fade_duration, // match the slide open duration so that we can fade in the
                    // background overlay
                    easing     : "ease-out",
                    delay      : 0,
                    iterations : 1, // this is the default but leave for reference purposes
                    fill       : "forwards" // this lets the " element retain the style values
                    // from the last keyframe when the animation ends "

                }

            ); // end of backgroundOverlayRef.current.animate()

            // see notes below for details on this state value
            setNotInitialPageLoad( true );

        } // end of if

        // ==============================
        // 620
        // ==============================

        // ==============================
        // browser width is less than or equal to 620px and showSideMenu is true
        // ==============================

        if ( 
            backgroundOverlayRef.current &&
            sideMenuContainerRef.current &&
            showSideMenu &&
            ( browserWidth <= 620 )
        ) {

            // side menu
            sideMenuContainerRef.current.animate(

                [

                    {
                        visibility : "hidden",
                        width      : '100vw',
                        transform  : "translateX( 100vw )" // the side menu starts off the screen
                        // to the right by 100vw
                    }, 
                    {
                        visibility : "visible",
                        width      : '100vw',
                        transform  : "translateX( 0 )" // this moves the side menu to the left by
                        // 100vw, thereby filling the viewport with the side menu
                    }
    
                ],
                {

                    duration   : side_menu_cross_fade_duration,
                    easing     : "ease-out",
                    delay      : 0,
                    iterations : 1, // this is the default but leave for reference purposes
                    fill       : "forwards" // this lets the " element retain the style values
                    // from the last keyframe when the animation ends "

                }

            ); // end of sideMenuContainerRef.current.animate()

            // background overlay
            backgroundOverlayRef.current.animate(

                [

                    {
                        visibility : "hidden",
                        opacity    : 0
                    }, 
                    {
                        visibility : "visible",
                        opacity    : 1
                    }

                ],
                {

                    duration   : side_menu_cross_fade_duration, // match the slide open duration so that we can fade in the
                    // background overlay
                    easing     : "ease-out",
                    delay      : 0,
                    iterations : 1, // this is the default but leave for reference purposes
                    fill       : "forwards" // this lets the " element retain the style values
                    // from the last keyframe when the animation ends "

                }

            ); // end of backgroundOverlayRef.current.animate()

            // see notes below for details on this state value
            setNotInitialPageLoad( true );

        } // end of if

        // ==============================
        // code block 3
        // ==============================

        // ==============================
        // 1376
        // ==============================

        // ==============================
        // browser width is less than or equal to 1376px and showSideMenu is false
        // ==============================

        // ==============================
        // remember, the code below will not run until notInitialPageLoad is true; therefore the
        // code below won't run on page load, which is great since before making this update the
        // code was running on page load and creating an odd closing side menu effect and this
        // makes since showSideMenu is false by default
        // ==============================

        if ( 
            backgroundOverlayRef.current &&
            sideMenuContainerRef.current &&
            !showSideMenu &&
            notInitialPageLoad &&
            ( browserWidth <= 1376 && browserWidth > 1280 )
        ) {

            // side menu
            sideMenuContainerRef.current.animate(

                [

                    {
                        visibility : "visible",
                        width      : '35vw',
                        transform  : "translateX( 0 )" // this starts with the side menu filling
                        // the viewport
                    },
                    {
                        visibility : "hidden",
                        width      : '35vw',
                        transform  : "translateX( 35vw )" // this moves the side menu off the
                        // screen to the right by 35vw
                    }

                ],
                {

                    duration   : side_menu_cross_fade_duration,
                    easing     : "ease-out",
                    delay      : 0,
                    iterations : 1, // this is the default but leave for reference purposes
                    fill       : "forwards" // this lets the " element retain the style values
                    // from the last keyframe when the animation ends "

                }

            ); // end of sideMenuContainerRef.current.animate()

            // background overlay
            backgroundOverlayRef.current.animate(

                [

                    {
                        visibility : "visible",
                        opacity    : 1
                    }, 
                    {
                        visibility : "hidden",
                        opacity    : 0
                    }
    
                ],
                {

                    duration   : side_menu_cross_fade_duration, // match the slide open duration so that we can fade out the
                    // background overlay
                    duration   : 0, // give our rotating cube transition, we needed to make the background
                    // overlay disappear immediately upon clicking a side menu item
                    easing     : "ease-out",
                    delay      : 0,
                    iterations : 1, // this is the default but leave for reference purposes
                    fill       : "forwards" // this lets the " element retain the style values
                    // from the last keyframe when the animation ends "

                }

            ); // end of backgroundOverlayRef.current.animate()

            // change this state value back to false so that this closing side menu animation
            // does not run by mistake
            setNotInitialPageLoad( false );

        } // end of if

        // ==============================
        // 1280
        // ==============================

        // ==============================
        // browser width is less than or equal to 1280px and showSideMenu is false
        // ==============================

        // ==============================
        // remember, the code below will not run until notInitialPageLoad is true; therefore the
        // code below won't run on page load, which is great since before making this update the
        // code was running on page load and creating an odd closing side menu effect and this
        // makes since showSideMenu is false by default
        // ==============================

        if ( 
            backgroundOverlayRef.current &&
            sideMenuContainerRef.current &&
            !showSideMenu &&
            notInitialPageLoad &&
            ( browserWidth <= 1280 && browserWidth > 1032 )
        ) {

            // side menu
            sideMenuContainerRef.current.animate(

                [

                    {
                        visibility : "visible",
                        width      : '42vw',
                        transform  : "translateX( 0 )" // this starts with the side menu filling
                        // the viewport
                    },
                    {
                        visibility : "hidden",
                        width      : '42vw',
                        transform  : "translateX( 42vw )" // this moves the side menu off the
                        // screen to the right by 42vw
                    }

                ],
                {

                    duration   : side_menu_cross_fade_duration,
                    easing     : "ease-out",
                    delay      : 0,
                    iterations : 1, // this is the default but leave for reference purposes
                    fill       : "forwards" // this lets the " element retain the style values
                    // from the last keyframe when the animation ends "

                }

            ); // end of sideMenuContainerRef.current.animate()

            // background overlay
            backgroundOverlayRef.current.animate(

                [

                    {
                        visibility : "visible",
                        opacity    : 1
                    }, 
                    {
                        visibility : "hidden",
                        opacity    : 0
                    }
    
                ],
                {

                    duration   : side_menu_cross_fade_duration, // match the slide open duration so that we can fade out the
                    // background overlay
                    duration   : 0, // give our rotating cube transition, we needed to make the background
                    // overlay disappear immediately upon clicking a side menu item
                    easing     : "ease-out",
                    delay      : 0,
                    iterations : 1, // this is the default but leave for reference purposes
                    fill       : "forwards" // this lets the " element retain the style values
                    // from the last keyframe when the animation ends "

                }

            ); // end of backgroundOverlayRef.current.animate()

            // change this state value back to false so that this closing side menu animation
            // does not run by mistake
            setNotInitialPageLoad( false );

        } // end of if

        // ==============================
        // 1032
        // ==============================

        // ==============================
        // browser width is less than or equal to 1032px and showSideMenu is false
        // ==============================

        // ==============================
        // remember, the code below will not run until notInitialPageLoad is true; therefore the
        // code below won't run on page load, which is great since before making this update the
        // code was running on page load and creating an odd closing side menu effect and this
        // makes since showSideMenu is false by default
        // ==============================

        if ( 
            backgroundOverlayRef.current &&
            sideMenuContainerRef.current &&
            !showSideMenu &&
            notInitialPageLoad &&
            ( browserWidth <= 1032 && browserWidth > 920 )
        ) {

            // side menu
            sideMenuContainerRef.current.animate(

                [

                    {
                        visibility : "visible",
                        width      : '42vw',
                        transform  : "translateX( 0 )" // this starts with the side menu filling
                        // the viewport
                    },
                    {
                        visibility : "hidden",
                        width      : '42vw',
                        transform  : "translateX( 42vw )" // this moves the side menu off the
                        // screen to the right by 42vw
                    }

                ],
                {

                    duration   : side_menu_cross_fade_duration,
                    easing     : "ease-out",
                    delay      : 0,
                    iterations : 1, // this is the default but leave for reference purposes
                    fill       : "forwards" // this lets the " element retain the style values
                    // from the last keyframe when the animation ends "

                }

            ); // end of sideMenuContainerRef.current.animate()

            // background overlay
            backgroundOverlayRef.current.animate(

                [

                    {
                        visibility : "visible",
                        opacity    : 1
                    }, 
                    {
                        visibility : "hidden",
                        opacity    : 0
                    }
    
                ],
                {

                    duration   : side_menu_cross_fade_duration, // match the slide open duration so that we can fade out the
                    // background overlay
                    duration   : 0, // give our rotating cube transition, we needed to make the background
                    // overlay disappear immediately upon clicking a side menu item
                    easing     : "ease-out",
                    delay      : 0,
                    iterations : 1, // this is the default but leave for reference purposes
                    fill       : "forwards" // this lets the " element retain the style values
                    // from the last keyframe when the animation ends "

                }

            ); // end of backgroundOverlayRef.current.animate()

            // change this state value back to false so that this closing side menu animation
            // does not run by mistake
            setNotInitialPageLoad( false );

        } // end of if

        // ==============================
        // 920
        // ==============================

        // ==============================
        // browser width is less than or equal to 920px and showSideMenu is false
        // ==============================

        // ==============================
        // remember, the code below will not run until notInitialPageLoad is true; therefore the
        // code below won't run on page load, which is great since before making this update the
        // code was running on page load and creating an odd closing side menu effect and this
        // makes since showSideMenu is false by default
        // ==============================

        if ( 
            backgroundOverlayRef.current &&
            sideMenuContainerRef.current &&
            !showSideMenu &&
            notInitialPageLoad &&
            ( browserWidth <= 920 && browserWidth > 768 )
        ) {

            // side menu
            sideMenuContainerRef.current.animate(

                [

                    {
                        visibility : "visible",
                        width      : '50vw',
                        transform  : "translateX( 0 )" // this starts with the side menu filling
                        // the viewport
                    },
                    {
                        visibility : "hidden",
                        width      : '50vw',
                        transform  : "translateX( 50vw )" // this moves the side menu off the
                        // screen to the right by 50vw
                    }

                ],
                {

                    duration   : side_menu_cross_fade_duration,
                    easing     : "ease-out",
                    delay      : 0,
                    iterations : 1, // this is the default but leave for reference purposes
                    fill       : "forwards" // this lets the " element retain the style values
                    // from the last keyframe when the animation ends "

                }

            ); // end of sideMenuContainerRef.current.animate()

            // background overlay
            backgroundOverlayRef.current.animate(

                [

                    {
                        visibility : "visible",
                        opacity    : 1
                    }, 
                    {
                        visibility : "hidden",
                        opacity    : 0
                    }
    
                ],
                {

                    duration   : side_menu_cross_fade_duration, // match the slide open duration so that we can fade out the
                    // background overlay
                    duration   : 0, // give our rotating cube transition, we needed to make the background
                    // overlay disappear immediately upon clicking a side menu item
                    easing     : "ease-out",
                    delay      : 0,
                    iterations : 1, // this is the default but leave for reference purposes
                    fill       : "forwards" // this lets the " element retain the style values
                    // from the last keyframe when the animation ends "

                }

            ); // end of backgroundOverlayRef.current.animate()

            // change this state value back to false so that this closing side menu animation
            // does not run by mistake
            setNotInitialPageLoad( false );

        } // end of if

        // ==============================
        // 768
        // ==============================

        // ==============================
        // browser width is less than or equal to 768px and showSideMenu is false
        // ==============================

        // ==============================
        // remember, the code below will not run until notInitialPageLoad is true; therefore the
        // code below won't run on page load, which is great since before making this update the
        // code was running on page load and creating an odd closing side menu effect and this
        // makes since showSideMenu is false by default
        // ==============================

        if ( 
            backgroundOverlayRef.current &&
            sideMenuContainerRef.current &&
            !showSideMenu &&
            notInitialPageLoad &&
            ( browserWidth <= 768 && browserWidth > 620 )
        ) {

            // side menu
            sideMenuContainerRef.current.animate(

                [

                    {
                        visibility : "visible",
                        width      : '60vw',
                        transform  : "translateX( 0 )" // this starts with the side menu filling
                        // the viewport
                    },
                    {
                        visibility : "hidden",
                        width      : '60vw',
                        transform  : "translateX( 60vw )" // this moves the side menu off the
                        // screen to the right by 60vw
                    }

                ],
                {

                    duration   : side_menu_cross_fade_duration,
                    easing     : "ease-out",
                    delay      : 0,
                    iterations : 1, // this is the default but leave for reference purposes
                    fill       : "forwards" // this lets the " element retain the style values
                    // from the last keyframe when the animation ends "

                }

            ); // end of sideMenuContainerRef.current.animate()

            // background overlay
            backgroundOverlayRef.current.animate(

                [

                    {
                        visibility : "visible",
                        opacity    : 1
                    }, 
                    {
                        visibility : "hidden",
                        opacity    : 0
                    }
    
                ],
                {

                    duration   : side_menu_cross_fade_duration, // match the slide open duration so that we can fade out the
                    // background overlay
                    duration   : 0, // give our rotating cube transition, we needed to make the background
                    // overlay disappear immediately upon clicking a side menu item
                    easing     : "ease-out",
                    delay      : 0,
                    iterations : 1, // this is the default but leave for reference purposes
                    fill       : "forwards" // this lets the " element retain the style values
                    // from the last keyframe when the animation ends "

                }

            ); // end of backgroundOverlayRef.current.animate()

            // change this state value back to false so that this closing side menu animation
            // does not run by mistake
            setNotInitialPageLoad( false );

        } // end of if

        // ==============================
        // 620
        // ==============================

        // ==============================
        // browser width is less than or equal to 620px and showSideMenu is false
        // ==============================

        // ==============================
        // remember, the code below will not run until notInitialPageLoad is true; therefore the
        // code below won't run on page load, which is great since before making this update the
        // code was running on page load and creating an odd closing side menu effect and this
        // makes since showSideMenu is false by default
        // ==============================

        if ( 
            backgroundOverlayRef.current &&
            sideMenuContainerRef.current &&
            !showSideMenu &&
            notInitialPageLoad &&
            ( browserWidth <= 620 )
        ) {

            // side menu
            sideMenuContainerRef.current.animate(

                [

                    {
                        visibility : "visible",
                        width      : '100vw',
                        transform  : "translateX( 0 )" // this starts with the side menu filling
                        // the viewport
                    },
                    {
                        visibility : "hidden",
                        width      : '100vw',
                        transform  : "translateX( 100vw )" // this moves the side menu off the
                        // screen to the right by 100vw
                    }

                ],
                {

                    duration   : side_menu_cross_fade_duration, // the fragments of the side menu was sometimes showing up
                    // when the header overlay slide off the screen so to fix this issue we
                    // changed the duration from side_menu_cross_fade_duration to 200 and this seemed to help
                    easing     : "ease-out",
                    delay      : 0,
                    iterations : 1, // this is the default but leave for reference purposes
                    fill       : "forwards" // this lets the " element retain the style values
                    // from the last keyframe when the animation ends "

                }

            ); // end of sideMenuContainerRef.current.animate()

            // background overlay
            backgroundOverlayRef.current.animate(

                [

                    {
                        visibility : "visible",
                        opacity    : 1
                    }, 
                    {
                        visibility : "hidden",
                        opacity    : 0
                    }
    
                ],
                {

                    duration   : side_menu_cross_fade_duration, // match the slide open duration so that we can fade out the
                    // background overlay
                    duration   : 0, // give our rotating cube transition, we needed to make the background
                    // overlay disappear immediately upon clicking a side menu item
                    easing     : "ease-out",
                    delay      : 0,
                    iterations : 1, // this is the default but leave for reference purposes
                    fill       : "forwards" // this lets the " element retain the style values
                    // from the last keyframe when the animation ends "

                }

            ); // end of backgroundOverlayRef.current.animate()

            // change this state value back to false so that this closing side menu animation
            // does not run by mistake
            setNotInitialPageLoad( false );

        } // end of if

        // ==============================
        // code block 4
        // ==============================

        // ==============================
        // add event listeners for the click and keydown events
        // ==============================

        // make sure the side menu is opened before adding the event listeners
        if ( sideMenuContainerRef.current && showSideMenu ) {

            // if we press the any key then we will call the handleKeyPress function above
            document.addEventListener( 'keydown', handleKeyPress, false );

            // if we click outside the modal ( anywhere in the document ) then we will call the
            // handleClickOutside function
            document.addEventListener( 'click', handleClickOutside, false );
            
            // make sure we remove the event listeners after we call the handleKeyPress and
            // handleClickOutside functions
            return () => {

                document.removeEventListener( 'keydown', handleKeyPress, false );

                document.removeEventListener( 'click', handleClickOutside, false );

            };

        } // end of if

    }, [ browserWidth, showSideMenu, handleKeyPress, handleClickOutside ] ); // end of useEffect 1

    // ==============================
    // useEffect(); 2
    // ==============================

    useEffect( () => {

        // define browserWidth
        browserWidth = window.innerWidth;

        // ==============================
        // add an event listener for the browser resize event
        // ==============================

        // ==============================
        // remember, if the side menu is open and then we resize the browser to a screen
        // size that is greater than 1376px then we hide the side menu
        // ==============================

        // if browserWidth exist then call the handleResize function
        if ( browserWidth ) {

            // remember, " Both methods achieve the same outcome, allowing you to pass arguments
            // to the function called by the event listener. It's important to avoid calling the
            // function directly in the addEventListener method like
            // window.addEventListener( 'click', myFunction( 'argument' ) ) because this will
            // execute the function immediately, instead of when the event occurs. "
            window.addEventListener( 'resize', () => { handleResize( showSideMenu ) }, false );

            // make sure we remove the event listener after we call the handleResize
            // function
            return () => {

                window.removeEventListener( 'resize', handleResize, false );

            };

        } // end of if

    }, [ browserWidth, showSideMenu ] ); // end of useEffect 2

    // ==============================
    // useEffect(); 3
    // ==============================

    // ==============================
    // when we close the side menu, make sure we close the services sub menu
    // ==============================

    useEffect( () => {

        // if showSideMenu is false then the sub menu must be closed and then we set
        // isServicesOpen to false and this will close the services sub menu everytime
        // the side menu closes
        if ( !showSideMenu ) {

            setIsServicesOpen( false )

        } // end of if
    
    }, [ showSideMenu ] ); // end of useEffect 3

    // ==============================
    // functions
    // ==============================

    // ==============================
    // handleResize function
    // ==============================

    async function handleResize( showSideMenu ) {

        // ==============================
        // code block 1
        // ==============================

        // ==============================
        // remember, we had to define browserWidth inside this function in order
        // to the get the 2 conditional statements below to work
        // ==============================

        // define browserWidth
        browserWidth = window.innerWidth;

        // ==============================
        // code block 2
        // ==============================

        if (
            sideMenuContainerRef.current &&
            backgroundOverlayRef.current &&
            showSideMenu &&
            browserWidth > 1376
        ) {

            // if the browser window or screen size is greater than 1376px then we want
            // to hide the side menu
            sideMenuContainerRef.current.style.visibility = 'hidden';
            // if the browser window or screen size is greater than 1376px then we want
            // to hide the background overlay
            backgroundOverlayRef.current.style.visibility = 'hidden';

        } // end of if

        else if (
            sideMenuContainerRef.current &&
            backgroundOverlayRef.current &&
            showSideMenu &&
            browserWidth <= 1376
        ) {

            // if the browser window or screen size is less than or equal to 1376px then
            // we want to show the side menu
            sideMenuContainerRef.current.style.visibility = 'visible';
            // if the browser window or screen size is less than or equal to 1376px then
            // we want to show the background overlay
            backgroundOverlayRef.current.style.visibility = 'visible';

        } // end of if

    } // end of handleResize


    return (

        <Fragment>

            {
                /*
                    // ==============================
                    // background overlay div
                    // ==============================
                */
            }
            <div 
                className={ styles.backgroundOverlay }
                ref={ backgroundOverlayRef }
            >
            </div>

            {
                /*
                    // ==============================
                    // side menu container
                    // ==============================
                */
            }
            <div
                className={ styles.sideMenuContainer }
                ref={ sideMenuContainerRef }
            >

                {
                    /*
                        // ==============================
                        // navigation tabs
                        // ==============================
                    */
                }
                <ul>

                    {
                        /*
                            // ==============================
                            // home ( show the home tab at all times )
                            // ==============================
                        */
                    }

                    <li>
                        <a
                            href="/"
                            onClick={ async ( e)  => 
                                {
                                    e.preventDefault(); // stop the browser from navigating immediately

                                    resetShowSideMenu(); // open or close the side menu and this state is in the Nav
                                    // component

                                    // wait for the slide-off animation to finish before navigating
                                    await new Promise( resolve => setTimeout( resolve, side_menu_cross_fade_duration ) );

                                    // now navigate, after the slide has visually completed
                                    navigate( '/' ); // uses ClientRouter's own navigation, transition included
                                } 
                            } // reset showSideMenu or close the side menu
                        >
                            <span>
                                <FaHome style={ { verticalAlign : '-3.0px', fontSize : '2.4rem', marginRight : '2.0rem' } } />
                            </span>
                            Home
                        </a>
                    </li>

                    {
                        /*
                            // ==============================
                            // services ( show the services tab at all times )
                            // ==============================
                        */
                    }

                    <li
                        className={ styles.sideMenuContainerServices }
                    >

                        {
                            /*
                                // ==============================
                                // nav item
                                // ==============================
                            */
                        }
                        <button
                            type="button"
                            className={ isServicesOpen ? styles.subMenuOpen : '' }
                            onClick={ () => setIsServicesOpen( !isServicesOpen ) }
                        >
                            <span>
                                <FaHammer style={ { fontSize : '2.4rem', marginRight : '2.0rem' } } />
                            </span>
                            Services

                            {
                                /*
                                    // ==============================
                                    // chevron
                                    // ==============================
                                */
                            }
                            <svg
                                className={ isServicesOpen ? styles.chevronOpen : styles.chevron }
                                width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"
                            >
                                <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>

                        </button>

                        {
                            /*
                                // ==============================
                                // sub menu item(s)
                                // ==============================
                            */
                        }
                        {

                            isServicesOpen ? (

                                <div>

                                    <a
                                        href="/decks"
                                        onClick={ async ( e)  => 
                                            {
                                                e.preventDefault(); // stop the browser from navigating immediately
        
                                                resetShowSideMenu(); // open or close the side menu and this state is in the Nav
                                                // component
        
                                                // wait for the slide-off animation to finish before navigating
                                                await new Promise( resolve => setTimeout( resolve, side_menu_cross_fade_duration ) );
        
                                                // then close the sub menu
                                                setIsServicesOpen( false );

                                                // now navigate, after the slide has visually completed
                                                navigate( '/decks' );
                                            } 
                                        } // reset showSideMenu or close the side menu
                                    >
                                        <span>
                                            <FiLayers style={ { fontSize: '2.4rem' } } />
                                        </span>
                                        {

                                            window.innerWidth <= 375 ? 'Deck Services' : 'Deck Services' // remember, before the changes, this was
                                            // window.innerWidth <= 375 ? 'Deck Builder' : 'Deck Builder Services'

                                        }
                                    </a>

                                    <a
                                        href="/pergolas"
                                        onClick={ async ( e)  => 
                                            {
                                                e.preventDefault(); // stop the browser from navigating immediately
        
                                                resetShowSideMenu(); // open or close the side menu and this state is in the Nav
                                                // component
        
                                                // wait for the slide-off animation to finish before navigating
                                                await new Promise( resolve => setTimeout( resolve, side_menu_cross_fade_duration ) );
        
                                                // then close the sub menu
                                                setIsServicesOpen( false );

                                                // now navigate, after the slide has visually completed
                                                navigate( '/pergolas' );
                                            } 
                                        } // reset showSideMenu or close the side menu
                                    >
                                        <span>
                                            <svg xmlns="http://www.w3.org/2000/svg"
                                                width="24" height="24" viewBox="0 0 24 24"
                                                fill="none" stroke="currentColor" stroke-width="2"
                                                stroke-linecap="round" stroke-linejoin="round"
                                                style={ { transform : 'translateY( -2.5px )' } }
                                            >
                                                { /* rafter ends */ }
                                                <line x1="5"  y1="5" x2="5"  y2="8" />
                                                <line x1="9"  y1="5" x2="9"  y2="8" />
                                                <line x1="13" y1="5" x2="13" y2="8" />
                                                <line x1="17" y1="5" x2="17" y2="8" />
                                                { /* header beam */ }
                                                <line x1="2" y1="8" x2="22" y2="8" />
                                                { /* posts */ }
                                                <line x1="5"  y1="8" x2="5"  y2="21" />
                                                <line x1="19" y1="8" x2="19" y2="21" />
                                                { /* ground */ }
                                                <line x1="2" y1="21" x2="22" y2="21" />
                                            </svg>
                                        </span>
                                        
                                        {

                                            window.innerWidth <= 375 ? 'Pergola Services' : 'Pergola Services' // remember, before the changes, this was
                                            // window.innerWidth <= 375 ? 'Pergolas Builder' : 'Pergolas Builder Services'

                                        }
                                    </a>

                                </div>

                            ) : null

                        }

                    </li>

                    {
                        /*
                            // ==============================
                            // request services ( show the request services tab at all times )
                            // ==============================
                        */
                    }

                    <li>
                        <a
                            href="/request-service"
                            onClick={ async ( e)  => 
                                {
                                    e.preventDefault(); // stop the browser from navigating immediately

                                    resetShowSideMenu(); // open or close the side menu and this state is in the Nav
                                    // component

                                    // wait for the slide-off animation to finish before navigating
                                    await new Promise( resolve => setTimeout( resolve, side_menu_cross_fade_duration ) );

                                    // now navigate, after the slide has visually completed
                                    navigate( '/request-service' );
                                } 
                            } // reset showSideMenu or close the side menu
                        >
                            <span>
                                <FaWrench style={ { verticalAlign : '-3.5px', fontSize : '2.4rem', marginRight : '2.0rem' } } />
                            </span>
                            Request Service
                        </a>
                    </li>

                    {
                        /*
                            // ==============================
                            // free estimate ( show the free estimate tab at all times )
                            // ==============================
                        */
                    }

                    <li>
                        <a
                            href="/get-started"
                            onClick={ async ( e)  => 
                                {
                                    e.preventDefault(); // stop the browser from navigating immediately

                                    resetShowSideMenu(); // open or close the side menu and this state is in the Nav
                                    // component

                                    // wait for the slide-off animation to finish before navigating
                                    await new Promise( resolve => setTimeout( resolve, side_menu_cross_fade_duration ) );

                                    // now navigate, after the slide has visually completed
                                    navigate( '/get-started' );
                                } 
                            } // reset showSideMenu or close the side menu
                        >
                            <span>
                                <FaRegCalendarCheck style={ { verticalAlign : '-3.50px', fontSize : '2.4rem', marginRight : '2.0rem' } } />
                            </span>
                            Free Estimate
                        </a>
                    </li>

                </ul>

            </div> { /* end of side menu container div */ }

        </Fragment>

    );

} // end of SideMenuComponent


