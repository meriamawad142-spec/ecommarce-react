// configuration of next auth

import { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { cookies } from "next/headers";
import { jwtDecode } from "jwt-decode";
export const authOptions: NextAuthOptions = {
  providers: [
    // way to login with email & password
    Credentials({
      // button name
      name: "myLogin",

      // inputs info
      credentials: {
        email: {
          label: "email",
          type: "email",
          placeholder: "example@example.com",
        },
        password: {
          label: "password",
          type: "password",
          placeholder: "********",
        },
      },

      // function to call api
      async authorize(credentials, req) {
        // excute when call api
        // get form values
        // on success ==> return obje
        try {
          const res = await fetch(
            `https://ecommerce.routemisr.com/api/v1/auth/signin`,
            {
              method: "POST",
              body: JSON.stringify({
                email: credentials?.email,
                password: credentials?.password,
              }),
              headers: {
                "content-type": "application/json",
              },
            },
          );
          const result = await res.json();
          if (!res.ok) {
            // const cookie = await cookies();
            // cookie.set("token", result.token, {
            //   httpOnly: true,
            // });

            throw new Error(result.message);
          }
          console.log(result);
          const jwt: { id: string; name: string; email: string } = jwtDecode(
            result.token,
          );
          return {
            id: jwt.id,
            name: result.user.name,
            email: result.user.email,
            accessToken: result.token,
          };
        } catch (err) {
          console.log(err);
          throw new Error(
            (err as Error).message || "Invalid email or password",
          );
          // return null;
        }
      },
    }),
  ],
  
callbacks: {
  jwt({ token, user }) {
    if (user) {
      token.routeToken = user.accessToken;
      token.id = user.id;
    }

    return token;
  },

  session({ session, token }) {
    if (session.user && token.id) {
      session.user.id = token.id;
    }

    return session;
  },
},

  pages: {
    signIn: "/login",
  },
};
