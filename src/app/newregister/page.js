'use client';

import * as React from 'react';

import Avatar from '@mui/material/Avatar';

import Button from '@mui/material/Button';


import TextField from '@mui/material/TextField';

import FormControlLabel from '@mui/material/FormControlLabel';

import Checkbox from '@mui/material/Checkbox';

import Link from '@mui/material/Link';

import Container from '@mui/material/Container';

import Box from '@mui/material/Box';



export default function Home() {


  const handleSubmit = (event) => {



    console.log("handling submit");

    event.preventDefault();

    const data = new FormData(event.currentTarget);



    let username = data.get('username')

    let pass = data.get('pass')


    console.log("Sent username:" + username)

    console.log("Sent pass:" + pass)



    runDBCallAsync(`http://localhost:3000/api/login?username=${username}&pass=${pass}&acc_type=${acc_type}`)





  }; // end handle submit


  async function runDBCallAsync(url) {



    const res = await fetch(url);

    const data = await res.json();
     if (!data) {
        return res.json({ error: "User not found" });
      }
    
      if (data.acc_type === "manager") {
        return res.json({ redirect: "/manager/manager.js" });
      }
    
      if (data.acc_type === "customer") {
        return res.json({ redirect: "/customer/customer.js" });
      }
    
      return res.json({ error: "Invalid role" });




    if(data.data== "valid"){

      console.log("login is valid!")




    } else {


      console.log("not valid  ")

    }

  }
  




  return (

      <Container maxWidth="sm">

        <Box sx={{ height: '100vh' }} >


          <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mt: 1 }}>

            <TextField

                margin="normal"

                required

                fullWidth

                id="username"

                label="username"

                name="username"

                autoComplete="username"

                autoFocus

            />

            <TextField

                margin="normal"

                required

                fullWidth

                name="pass"

                label="Pass"

                type="pass"

                id="pass"

                autoComplete="current-password"



            />
            <TextField

                margin="normal"

                required

                fullWidth

                name="pass2"

                label="Pass2"

                type="pass2"

                id="pass2"

                autoComplete="repeat-password"



            />
            <TextField

                margin="normal"

                required

                fullWidth

                name="tel"

                label="tel"

                type="tel"

                id="tel"

                autoComplete="telephone"



            />
            <TextField

                margin="normal"

                required

                fullWidth

                name="pass3"

                label="Pass3"

                type="pass3"

                id="pass3"

                autoComplete="current-password3"



            />


            <FormControlLabel

                control={<Checkbox value="remember" color="primary" />}

                label="Remember me"

            />

            <Button

                type="submit"
                  //onClick={() => router.push('/dashboard')}
       

                fullWidth

                variant="contained"

                sx={{ mt: 3, mb: 2 }}

            >

              Sign In

            </Button>

          </Box>

        </Box>

      </Container>

  ); // end return

}

