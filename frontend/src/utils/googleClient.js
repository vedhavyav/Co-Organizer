import {gapi} from "gapi-script"; 

const CLIENT_ID = process.env.REACT_APP_GOOGLE_CLIENT_ID;
const API_KEY = process.env.REACT_APP_GOOGLE_API_KEY;
const DISCOVERY_DOCS = [process.env.REACT_APP_GOOGLE_DISCOVERY_DOCS];
const SCOPES = process.env.REACT_APP_GOOGLE_SCOPES;

export const initClient = () => {
    gapi.load("client:auth2", ()=> {
        gapi.client 
            .init ({
                apiKey: API_KEY, 
                clientId : CLIENT_ID, 
                discoveryDocs : DISCOVERY_DOCS, 
                scope:SCOPES, 
            })
            .then (()=> console.log("Google API Initialized"))
            .catch((err) => console.error("Error Initializing Google API", err)); 
    }); 
}; 
