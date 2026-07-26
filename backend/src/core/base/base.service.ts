import { logger } from '../../config/logger.config.js';

export abstract class BaseService {
  protected readonly logger = logger;
}
