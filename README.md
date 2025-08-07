# agisit23-g21


## Add your files

- [ ] [Create](https://docs.gitlab.com/ee/user/project/repository/web_editor.html#create-a-file) or [upload](https://docs.gitlab.com/ee/user/project/repository/web_editor.html#upload-a-file) files
- [ ] [Add files using the command line](https://docs.gitlab.com/ee/gitlab-basics/add-file.html#add-a-file-using-the-command-line) or push an existing Git repository with the following command:

```
cd existing_repo
git remote add origin https://gitlab.rnl.tecnico.ulisboa.pt/agisit/agisit23-g21.git
git branch -M master
git push -uf origin master
```

***

## Name
Multiplayer Tic-tac-toe

## Description
Each client chooses a room number and if there are two clients on the same room you play as player "X" against the other person. You can reset the board, clear the score and submit the score to the database and check it was added.

## Usage
Use examples liberally, and show the expected output if you can. It's helpful to have inline the smallest example of usage that you can demonstrate, while providing links to more sophisticated examples if they are too long to reasonably include in the README.

To create the server:
1. Get inside the the server folder and open a terminal.
2. npm i express socket.io mysql2

To run the server:
node index.js

To create a client:
1.Get inside the client folder and open a terminal.
2.npm install

To run a client:
1.npm start

Connection to the running application is done through the external IP of the balancer.

## Authors and acknowledgment
Show your appreciation to those who have contributed to the project.
Luis Dias 98557
Gonçalo Veiga 96738
Tiago Dinis 98970
