import chalk from 'chalk';

/**
 * Logs a styled success message
 * @param {string} msg
 *
 */ 

const logSuccess = (msg) => {
  console.log(chalk.green(msg));
}

logSuccess("Chalk installed ")
