#!/bin/bash
cd /home/kavia/workspace/code-generation/tic-tac-toe-online-1279-1288/game_frontend
npm run build
EXIT_CODE=$?
if [ $EXIT_CODE -ne 0 ]; then
   exit 1
fi

