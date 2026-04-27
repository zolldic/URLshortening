Create a new short URL --> POST /shorten
Retrieve an original URL from a short URL
Update an existing short URL
Delete an existing short URL
Get statistics on the short URL (e.g., number of times accessed)

POST /shorten --> this endpoint should take a url (original) and create a shortURL from it
{
"url": "https://www.google.com"
}  
this url should be taken by the server and create a short url from it, both the original and the shorten url should be stored in a database

if created secessfully should return 201 status code

the endpoint should validate the request body, this means that only valid url should be acceptable

if the request failed , a status code of 400 bad request, some of the errors possible is validation errors

the shortURLs should be unique, and randomly generated --> this means that I have to create a generate_url() alogrithem that achieve this

I think that the short url should be as folllow:
the server produce a {short_code}, this short code when a user send a GET request to the server
localhost:3000/{short_code} --> this should redirect the user to the original url

    what this means is that, first, the server will take the original url, create the short code, save both short and original url to the database,




    POST: /shorten -- create shortURL from originalURL.
      success: 201
      failed: 400


    GET: localhost:3000/{shortCode}
      success: 200 ok. --> redirect to the original url
      failed: 400



justification on why using sqllite

'''

Yes for now it is only schronous.

It might have likely been influenced by a few factors. One is that SQLite itself is an embedded database that runs in the same process as the application. For many common use cases, the overhead of managing asynchronous operations might not be necessary, and a simple, synchronous API can be easier to use and reason about.

Please note that that the node:sqlite module is still experimental. It's possible that an asynchronous version could be added in the future as it matures.
'''

the database schema:
id: unique int
originalURL: string
shortenURL: string
accessed: int
