import { ArgumentsHost, Catch, ExceptionFilter, HttpStatus } from '@nestjs/common';
import { QueryFailedError } from 'typeorm';

@Catch(QueryFailedError)
export class TypeOrmExceptionFilter implements ExceptionFilter {
  catch(exception: QueryFailedError & { driverError?: any }, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const res = ctx.getResponse();
    const err = exception.driverError || {};
    // Postgres specific
    if (err.code === '23505') {
      return res.status(HttpStatus.CONFLICT).json({ message: 'Duplicate value violates unique constraint' });
    }
    if (err.code === '23502') {
      return res.status(HttpStatus.BAD_REQUEST).json({ message: `Missing required field: ${err.column || 'unknown'}` });
    }
    return res.status(HttpStatus.BAD_REQUEST).json({ message: 'Invalid request', detail: err.detail || String(exception) });
  }
}
