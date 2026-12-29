import { BaseModel } from './BaseModel.js';
import { pool } from '../config/db.js';
import { normalizeProfileInput } from '../services/inputNormalization.js';

class User extends BaseModel {
  static tableName = 'users';
  static primaryKey = 'user_id'; // Especificar que la clave primaria es user_id, no id

  // MariaDB (utf8mb4_general_ci) comparaba sin distinguir mayúsculas; se conserva con lower().
  static async findByEmail(email) {
    const { rows } = await this.pool.query(
      'SELECT * FROM users WHERE lower(email) = lower($1) ORDER BY user_id LIMIT 1',
      [email]
    );
    return rows[0] || null;
  }

  static async findByUsername(username) {
    const { rows } = await this.pool.query(
      'SELECT * FROM users WHERE lower(username) = lower($1) ORDER BY user_id LIMIT 1',
      [username]
    );
    return rows[0] || null;
  }

  static async create({ username, email, password }) {
    const { rows } = await this.pool.query(
      'INSERT INTO users (username, email, password) VALUES ($1, $2, $3) RETURNING user_id',
      [username, email, password]
    );
    return this.findById(rows[0].user_id);
  }

  static async createUserProfile(userId, profileData) {
    try {
      // Verificar si ya existe un perfil para este usuario
      const { rows: existingProfile } = await this.pool.query(
        'SELECT * FROM user_profiles WHERE user_id = $1',
        [userId]
      );
      
      const { age, weight, height } = profileData;
      // Valores canónicos (CHECK de user_profiles) desde el módulo único; un valor desconocido lanza InvalidInputError
      const { gender, activity_level, training_frequency, primary_goal, sweat_level, caffeine_tolerance, dietary_restrictions } =
        normalizeProfileInput(profileData);

      if (existingProfile && existingProfile.length > 0) {
        // Actualizar perfil existente
        await this.pool.query(
          `UPDATE user_profiles SET
           age = $1,
           weight = $2,
           height = $3,
           gender = $4,
           activity_level = $5,
           training_frequency = $6,
           primary_goal = $7,
           sweat_level = $8,
           caffeine_tolerance = $9,
           dietary_restrictions = $10
           WHERE user_id = $11`,
          [
            age, 
            weight, 
            height, 
            gender, 
            activity_level, 
            training_frequency, 
            primary_goal, 
            sweat_level, 
            caffeine_tolerance, 
            dietary_restrictions, 
            userId
          ]
        );
      } else {
        // Crear nuevo perfil
        await this.pool.query(
          `INSERT INTO user_profiles (
            user_id, 
            age, 
            weight, 
            height, 
            gender, 
            activity_level, 
            training_frequency, 
            primary_goal, 
            sweat_level, 
            caffeine_tolerance, 
            dietary_restrictions
          ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)`,
          [
            userId, 
            age, 
            weight, 
            height, 
            gender, 
            activity_level, 
            training_frequency, 
            primary_goal, 
            sweat_level, 
            caffeine_tolerance, 
            dietary_restrictions
          ]
        );
      }
      
      return true;
    } catch (error) {
      console.error('Error en createUserProfile:', error);
      throw error;
    }
  }

  static async getUserById(userId) {
    try {
      const { rows } = await pool.query(
        'SELECT user_id, username, email, created_at FROM users WHERE user_id = $1',
        [userId]
      );
      return rows[0];
    } catch (error) {
      console.error('Error in getUserById:', error);
      throw error;
    }
  }

  static async getUserProfile(userId) {
    try {
      const { rows } = await pool.query(
        'SELECT * FROM user_profiles WHERE user_id = $1 ORDER BY profile_id LIMIT 1',
        [userId]
      );
      return rows[0];
    } catch (error) {
      console.error('Error in getUserProfile:', error);
      throw error;
    }
  }
}

export default User;