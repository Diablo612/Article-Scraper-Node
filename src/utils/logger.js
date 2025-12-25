class Logger {
  info(message, data = null) {
    console.log(`ℹ️  ${message}`, data || '');
  }

  success(message, data = null) {
    console.log(`✅ ${message}`, data || '');
  }

  error(message, error = null) {
    console.error(`❌ ${message}`, error || '');
  }

  warning(message, data = null) {
    console.warn(`⚠️  ${message}`, data || '');
  }

  step(stepNumber, totalSteps, message) {
    console.log(`\n[${ stepNumber}/${totalSteps}] ${message}`);
  }
}

export default new Logger();
