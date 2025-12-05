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
import { useRouter } from 'next/navigation';


export default function Home() {

  const router = useRouter();

  const handleSubmit = (event) => {
    


    console.log("handling submit");

    event.preventDefault();

    const data = new FormData(event.currentTarget);



    let username = data.get('username')

    let pass = data.get('pass')


    console.log("Sent username:" + username)

    console.log("Sent pass:" + pass)



    runDBCallAsync(`http://localhost:3000/api/login?username=${username}&pass=${pass}`)





  }; // end handle submit


  async function runDBCallAsync(url) {

    

    const res = await fetch(url);

    const data = await res.json();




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

                label="username Address"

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

            <FormControlLabel

                control={<Checkbox value="remember" color="primary" />}

                label="Remember me"

            />

            <Button

                type="submit"
                  onClick={() => router.push('/dashboard')}
            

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

