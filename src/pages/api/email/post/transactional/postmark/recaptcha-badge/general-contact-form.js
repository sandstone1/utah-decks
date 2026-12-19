



// ==============================
// note #1
// ==============================

// ==============================
// send transactional email to user
// ==============================

// ==============================
// remember, we had to approve our domain inside Postmark so that we could
// send transitional emails to users or use contact forms in our site
// ==============================

// remember, to send a transitional email ( i.e. an order confirmation, welcome email after
// user registration, password reset, etc. ) change the " To : " value below to `${ email }`,
// which is the user email

// ==============================
// end of send transactional email to user
// ==============================





// ==============================
// note #2
// ==============================

// ==============================
// change the from address for the transactional email to user
// ==============================

// in this case, I am changing the from email address from
// " rhall@silveradorealestatepartners.com " or
// " process.env.postmark_from_email_default " to
// " orders@silveradorealestatepartners.com " or
// " process.env.postmark_from_email_orders "

// step 1 -
// remember, we had to add a new signature under the heading " Sender Signatures "
// on the Postmark site and once we added a new signature then Postmark sent an
// email confirmation to the new from email address or 
// " orders@silveradorealestatepartners.com " and once I confirmed the new from email
// address I could that email address as the from email as needed

// ==============================
// remember, since we verified our domain for enchantedratings.com we did not
// have to do step 1 above and verifying our domain also allowed us to use any
// email prefix we like, whether that be roger@enchantedratings.com or
// orders@enchantedratings.com, etc.
// ==============================

// step 2 -
// remember, I had to update the next.config.js file with this new variable setup and
// add this address to my environmental variable setup for this website in Netlify

// step 3 -
// then I had to change the " From : " value from
// " process.env.postmark_from_email_default " to
// " process.env.postmark_from_email_orders "

// ==============================
// end of change the from address for the transactional email to user
// ==============================







// ==============================
// note #3
// ==============================

// ==============================
// remember, in the portfolio site or " http://localhost:3016/contact " we have an example
// of how to use react email
// ==============================








// the function below will handle incoming requests sent to 
// " localhost:3036/api/email/post/transactional/postmark/recaptcha-badge/general-contact-form " and inside
// the function we can execute server side code and any code we write inside this function
// will never end up in any client side code bundle

// bring in the Postmark email library
import postmark from 'postmark';

// get the Postmark client constant and we can use this constant to route the user generated
// email to Postmark and then to the Company specified email address
const client = new postmark.ServerClient( import.meta.env.POSTMARK_SERVER_TOKEN );
// we need this package so we can hash the email and phone number before sending them to Meta
import crypto from 'node:crypto';



// ==============================
// purpose : allow for contact form submissions from users
// ==============================

// @desc    - use the Postmark email API to receive emails from our contact us form
// @route   - POST request to /api/email/post/transactional/postmark/recaptcha-badge/general-contact-form
// @access  - Public route

// request = HTTP incoming message

// cookies are added so we can read the visitor's Meta pixel cookies ( _fbc and _fbp )
// and send them with the conversions API event, which helps Facebook match the lead
// to the exact ad click
export async function POST( { request, cookies } ) {

    // in this function we will accept an incoming request with the name, email and message
    // fields and in this case we do not want to verify that the request is coming from an
    // authenticated user and then we will use the Postmark email api to route the user
    // generated contact form email through their servers first and then Postmark will route
    // the information in the user generated email to a specified Company's email address
    // and then we will return some json data to the client or browser as part of the server
    // response

    // ==============================
    // check request type
    // ==============================

    // check for the request type
    if ( request.method !== 'POST' ) {

        // exit the funtion at this point in the code
        return;

    }

    // ==============================
    // request type correct - proceed forward
    // ==============================

    // ==============================
    // extract data from incoming request
    // ==============================

    // get the data from the request
    const body = await request.json();

    // extract the data information from the incoming request and then save the
    // data to the corresponding names
    const first_name   = body.first_name;
    const last_name    = body.last_name;
    const email        = body.email.trim().toLowerCase(); // make sure we decapitalize User@Example.com or in any large letters;
    const phone        = body.phone;
    const message      = body.message;
    const token        = body.token;
    const event_id     = body.event_id;
    const utm_source   = body.utm_source;
    const utm_medium   = body.utm_medium;
    const utm_campaign = body.utm_campaign;
    const utm_term     = body.utm_term;
    const utm_content  = body.utm_content;
    const gclid        = body.gclid;
    // organic search tracking for website form submissions - part 3 of 3
    const referrer     = body.referrer;

    // ==============================
    // server side validation - #1
    // ==============================

    // ==============================
    // server side validation - verify reCAPTCHA
    // ==============================

    // try sending the secret key and the response token to the Google reCAPTCHA
    // API for authentication
    try {

        // step 1
        // first let's get the secret key
        const secret = import.meta.env.GOOGLE_RECAPTCHA_BADGE_SECRET_KEY;

        // ==============================
        // catch the error
        // ==============================

        // ==============================
        // even though the v2 invisible reCAPTCHA option should always send a token when a
        // user clicks on the form submit button; however, out of an abundance of caution
        // I made sure to throw an error if for some reason the token equaled null or
        // equaled an empty string
        // ==============================

        // step 2
        // need to check for null or an empty string and then throw an Error if needed
        if ( token === null || token === '' ) {

            throw new Error();

        } // end of if

        // step 3
        // get the Google reCAPTCHA API endpoint
        const endpoint = `https://www.google.com/recaptcha/api/siteverify?secret=${secret}&response=${token}`;

        // step 4
        // make the fetch request to Google reCAPTCHA API for authentication
        const response = await fetch(
            endpoint,
            {
                method : 'POST'
            }
        );

        // STEP 5
        // the fetch request above returns a response object and then we can apply the
        // json(); method to the reponse object and this will convert the response
        // object into a JavaScript object that we can use and we will call this JavaScript
        // object " data " and the data object in this case is the response we get back from
        // the api route
        const data = await response.json();

        // test
        // console.log( token );
        // console.log( res );
        // console.log( res.ok );
        // console.log( data );
        // console.log( data.success );
        // console.log( res.status );

        // ==============================
        // catch the error
        // ==============================

        // ==============================
        // remember, if data.success is false then we need to catch this error and to make
        // sure we catch this error we threw an error as shown in step 6 below; otherwise,
        // the catch block was not catching all the instances when data.success was false,
        // which is bad
        // ==============================

        // step 6
        // if data.success is false then throw an Error
        if ( !data.success ) {

            throw new Error();

        } // end of if

        // step 7
        // ==============================
        // if everything ran ok or data.success is true then proceed to server side
        // validation - #2
        // ==============================

        // note
        // ==============================
        // remember, the below code will run if we uncomment out the code block and when
        // it runs we will see a success message of " reCAPTCHA successfully verified "
        // in the frontend and we will exit the function at this point in the code; however,
        // if reCAPTCHA was successfully verified then we want to do nothing in this code block
        // and just move on to the next code block or server side validation - #2  
        // ==============================
        /*
            // 201 " means that the request was successful "
            res.status( 200 );

            // and then send back to the browser as part of the server response an object
            // and use the json data transfer format and remember the object below will be
            // transformed into json automatically
            res.json( { message : 'reCAPTCHA successfully verified' } );

            // exit the funtion at this point in the code
            return;
        */

    } catch( error ) {

        // test
        console.log( error );

        // " The 500 ( internal server error ) status code indicates that the server encountered
        // an unexpected condition that prevented it from fulfilling the request. "

        // the astro / web standard way to send a response

        // and then send back to the browser as part of the server response an object
        // and use the json data transfer format and remember the object below will be
        // transformed into json automatically
        return new Response(

            JSON.stringify( { message : 'Error verifying reCAPTCHA. Please try again.' } ),
            { 
                status  : 500,
                headers : { 'Content-Type': 'application/json' }
            }

        );

    } // end of try catch

    // ==============================
    // reCaptcha data.success was true - proceed forward
    // ==============================

    // ==============================
    // server side validation - #2
    // ==============================

    // ==============================
    // server side validation - confirm first name, last name, email, phone and message
    // fields
    // ==============================

    // check and make sure the data exist and do some server side validation here and
    // remember that frontend validation can be circumvented and therefore manipulated
    // so we shouldn't relay on frontend validation and remember frontend vaidation is
    // more of a convinent feature and something that is nice to have; instead, to really
    // make sure we get valid data and that we work with valid data we should always
    // validate the data on the server or inside the api route since the code on the server
    // can't be viewed or changed by unscrupulous users
    if ( first_name === '' || last_name === '' || email === '' || phone === '' || message === '' ) {

        // 400 represents a bad request or " indicates that the server cannot or will
        // not process the request due to something that is perceived to be a client error "

        // the astro / web standard way to send a response

        // and then send back to the browser as part of the server response an object
        // and use the json data transfer format and remember the object below will be
        // transformed into json automatically
        return new Response(

            JSON.stringify( { message : 'The first name, last name, email, phone and message fields have to be filled out in order to send the contact form. Please try again.' } ),
            { 
                status  : 400,
                headers : { 'Content-Type': 'application/json' }
            }

        );

    } // end of if

    // ==============================
    // first name, last name, email, phone and message fields exist - proceed forward
    // ==============================

    // ==============================
    // server side validation - #3
    // ==============================

    // ==============================
    // server side validation - validate the email
    // ==============================

    // ==============================
    // email validation function
    // ==============================

    // this came from
    // " https://stackoverflow.com/questions/46155/how-to-validate-an-email-address-in-javascript "
    // and was the second answer on the page
    function validateEmail( email ) {

        // the regex
        const regex = /\S+@\S+\.\S+/;

        // test the regex against the email
        const isEmailValid = regex.test( email );

        // return the boolean isEmailValid
        return isEmailValid;

    } // end of validateEmail

    if ( !validateEmail( email ) ) {

        // 400 represents a bad request or " indicates that the server cannot or will
        // not process the request due to something that is perceived to be a client error "

        // the astro / web standard way to send a response

        // and then send back to the browser as part of the server response an object
        // and use the json data transfer format and remember the object below will be
        // transformed into json automatically
        return new Response(

            JSON.stringify( { message : 'The email you entered is not valid. Please try again.' } ),
            { 
                status  : 400,
                headers : { 'Content-Type': 'application/json' }
            }

        );

    } // end of if

    // ==============================
    // email is ok - proceed forward
    // ==============================

    // ==============================
    // server side validation - #4
    // ==============================

    // ==============================
    // server side validation - validate the phone
    // ==============================

    // ==============================
    // phone validation function
    // ==============================

    // this came from
    // " https://stackoverflow.com/questions/46155/how-to-validate-an-email-address-in-javascript "
    // and was the second answer on the page
    function validatePhone( phone ) {

        // the regex
        const regex = /^[0-9]{3}-[0-9]{3}-[0-9]{4}$/;

        // test the regex against the phone
        const isPhoneValid = regex.test( phone );

        // return the boolean isPhoneValid
        return isPhoneValid;

    } // end of validatePhone

    if ( !validatePhone( phone ) ) {

        // 400 represents a bad request or " indicates that the server cannot or will
        // not process the request due to something that is perceived to be a client error "

        // the astro / web standard way to send a response

        // and then send back to the browser as part of the server response an object
        // and use the json data transfer format and remember the object below will be
        // transformed into json automatically
        return new Response(

            JSON.stringify( { message : 'The phone number you entered is not valid. Please use the following format: 801-555-1212. Please try again.' } ),
            { 
                status  : 400,
                headers : { 'Content-Type': 'application/json' }
            }

        );

    } // end of if

    // ==============================
    // phone is ok - proceed forward
    // ==============================

    // ==============================
    // server side validation - #5
    // ==============================

    // ==============================
    // define variables
    // ==============================

    // remember, we have to define any variables that are included inside the try catch
    // block outside the try catch block so that we get the scoping right or so that
    // we have access to these variables later in the code when were outside the try
    // catch block

    // in this case, we don't need to define emalResponseFromPostmark since we don't
    // need access to it outside the try catch block
    let emalResponseFromPostmark;

    // ==============================
    // try sending the email to Postmark
    // ==============================

    // I had to use a try catch block here instead of a if else statement since in the past
    // I haven't been able to catch all the errors with the if else statement
    try {

        // ==============================
        // send the email to Postmark
        // ==============================

        emalResponseFromPostmark = await client.sendEmail(

            {
                "From"          : import.meta.env.POSTMARK_FROM_EMAIL,
                "To"            : import.meta.env.POSTMARK_TO_EMAIL,
                "Cc"            : import.meta.env.POSTMARK_TO_EMAIL,
                "Subject"       : "New Utah Decks contact form submission",
                "HtmlBody"      : `<p style="padding: 20px 0 0 0;">Name: <strong>${ first_name } ${ last_name }</strong></p>
                <p>Email address: <strong>${ email }</strong></p>
                <p>Phone number: <strong>${ phone }</strong></p>
                <p>Message: <strong>${ message }</strong></p>`,
                "MessageStream" : "outbound",
            }

        );

        // log this message
        console.log( 'email to Postmark succeeded' );

    } catch ( error ) { // if the email was not sent successfully to Postmark then do the following

        // log this message
        console.log( 'email to Postmark failed', error );
    
        // ==============================
        // email not sent - proceed forward
        // ==============================

        // " The 500 ( internal server error ) status code indicates that the server encountered
        // an unexpected condition that prevented it from fulfilling the request. "

        // the astro / web standard way to send a response

        // and then send back to the browser as part of the server response an object
        // and use the json data transfer format and remember the object below will be
        // transformed into json automatically
        return new Response(

            JSON.stringify( { message : 'Something went wrong. Please try again.' } ),
            { 
                status  : 500,
                headers : { 'Content-Type': 'application/json' }
            }

        );

    } // end of try catch

    // ==============================
    // form submission on Postmark is ok - proceed forward
    // ==============================

    // ==============================
    // server side validation - #6
    // ==============================

    // ==============================
    // GHL - send the form data to GHL
    // ==============================

    // this runs after Postmark succeeds, and its own success/failure doesn't block
    // the user-facing response — if GHL's webhook is down, the customer's email
    // still went through and they should still see a success message
    try {

        // ==============================
        // send the contact information, utm parameters, gclid, facebook ad click id to GHL
        // and we do this because everything that happens later ( texts, the pipeline card,
        // tagging, sending results back to Google and Meta ) runs off what’s saved on the
        // contact
        // ==============================
    
        await fetch(

            'https://services.leadconnectorhq.com/hooks/3o7ZhJVGuAbo6mdPBAh9/webhook-trigger/z9n5StqFhPG9DjZSL6mE',
            {
                method  : 'POST',
                headers : { 'Content-Type': 'application/json' },
                body    : JSON.stringify( {
                    firstName   : first_name,
                    lastName    : last_name,
                    email       : email,
                    phone       : phone,
                    customData  : {
                        message      : message,
                        eventID      : event_id,
                        source       : 'website_contact_form',
                        utm_source   : utm_source,
                        utm_medium   : utm_medium,
                        utm_campaign : utm_campaign,
                        utm_term     : utm_term,
                        utm_content  : utm_content,
                        gclid        : gclid,
                        // facebook ad click id and browser id from the pixel cookies, saved on the
                        // contact so later pipeline events can be sent back to Meta
                        fbc          : cookies.get( '_fbc' )?.value,
                        fbp          : cookies.get( '_fbp' )?.value,
                        referrer     : referrer
                    }
                } )
            }

        );

        // note to self
        console.log( 'GHL webhook succeeded' );

    } catch ( error ) { // if GHL webhook failed then do the following

        // log it, but don't fail the request over this — the customer's email
        // already went through via Postmark above
        console.log( 'GHL webhook failed:', error );

    } // end of try catch

    // ==============================
    // GHL webhook succeeded - proceed forward
    // ==============================

    // ==============================
    // server side validation - #7
    // ==============================

    // ==============================
    // server side Meta Conversions API call
    // ==============================

    // ==============================
    // this is what fires when someone completes an action you count as a lead
    // ( likely right after a GHL booking submission ), telling Facebook
    // "this specific person just converted" so it can optimize your ad
    // delivery and give you accurate reporting
    // ==============================

    // ==============================
    // this replaces the GHL's "Meta conversion API" workflow action — instead
    // of letting GHL build and send the lead event to Facebook on our behalf,
    // this block does that job directly from our own server code
    // ==============================

    // this block is your own private, direct line to Facebook — doing exactly
    // what GHL's action was doing with the Meta conversion API, but with the one
    // critical addition ( event_id ) that GHL's UI didn't let us set

    // so this way let's us set the event id on the server, preventing the double
    // counting lead problem we were running into before
    try {

        // the hash helper function and used to hash the email and phone number
        // and FB needs the hashed versions
        const hash = ( value ) => {

            // this one line takes a raw value like an email, standardizes it, then
            // irreversibly scrambles it into a safe format Meta requires before
            // it'll accept user_data in a conversions API event

            // crypto.createHash( 'sha256' ) creates a new SHA-256 hashing object

            // .digest( 'hex' ) runs the scrambling and outputs the result as a
            // hexadecimal string that represents the hashed version of our input
            return crypto.createHash( 'sha256' ).update( value.trim().toLowerCase() ).digest( 'hex' );
    
        };

        const fbResponse = await fetch(

            `https://graph.facebook.com/v21.0/2171949420368434/events?access_token=${ import.meta.env.META_ACCESS_TOKEN }`,
            {
                method  : 'POST',
                headers : { 'Content-Type': 'application/json' },
                body    : JSON.stringify( {
                    data : [
                        {
                            event_name    : 'Lead',
                            event_time    : Math.floor( Date.now() / 1000 ),
                            event_id      : event_id,
                            // the page the visitor submitted the form from, required by Meta for website events
                            event_source_url : request.headers.get( 'referer' ),
                            action_source : 'website',
                            user_data     : {
                                // the hashed email ( em ) and phone ( ph ), used to help
                                // FB match this event to a real person / ad account for attribution
                                em : [ hash( email ) ],
                                ph : [ hash( phone.replace( /\D/g, '' ) ) ],
                                // fbc is the Facebook ad click id ( from fbclid ) and fbp is the browser id,
                                // both set by the pixel and these are sent as-is ( not hashed ) and are left
                                // out if missing
                                fbc : cookies.get( '_fbc' )?.value,
                                fbp : cookies.get( '_fbp' )?.value,
                                // the visitor's browser info, required by Meta for website events
                                client_user_agent : request.headers.get( 'user-agent' )
                            },
                            custom_data   : {
                                value     : 30000,
                                currency  : 'USD'
                            },
                            // test_event_code : 'TEST45409'
                        }
                    ]
                } )
            }

        );

        // see of the fetch call was successful
        const fbResult = await fbResponse.json();
        // test
        console.log( 'Meta CAPI response:', fbResult );

        // console.log( 'Meta CAPI direct call succeeded' );

    } catch ( error ) {

        console.log( 'Meta CAPI direct call failed:', error );

    } // end of try catch

    // ==============================
    // this now sits outside and after the 3 try/catch blocks above, so it always runs once
    // Postmark has succeeded, regardless of what happened with GHL webhook or the FB CAPI
    // call - proceed forward
    // ==============================

    // ==============================
    // server side validation - #8
    // ==============================

    // ==============================
    // send the following information back to the browser as part of the server response
    // ==============================
    
    // 201 " indicates that the request has succeeded and has led to the creation of a
    // resource "

    // the astro / web standard way to send a response

    // and then send back to the browser as part of the server response an object
    // and use the json data transfer format and remember the object below will be
    // transformed into json automatically
    return new Response(

        JSON.stringify( 
        { 
            message  : 'You have successfully submitted the contact form! Someone will call you shortly. Best regards, The Utah Decks Team',
            response : emalResponseFromPostmark
        } ),
        { 
            status  : 201,
            headers : { 'Content-Type': 'application/json' }
        }

    );

} // end of handler


