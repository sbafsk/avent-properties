#!/usr/bin/env tsx

/**
 * Production seed data CLI script for Avent Properties
 * Usage: 
 *   npm run seed:production          # Load production data
 *   npm run seed:production --clean  # Clean then load
 *   npm run seed:production --help   # Show help
 */

import { config } from 'dotenv'
import { createClient } from '@supabase/supabase-js'
import { Database } from '../lib/database.types'
import { ProductionSeedLoader } from '../lib/seed/production-seed'

// Load environment variables from .env.local
config({ path: '.env.local' })

// Environment validation
function validateEnvironment(): { url: string; key: string } {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (!supabaseUrl || !supabaseKey) {
    console.error('❌ Missing required environment variables:')
    console.error('   NEXT_PUBLIC_SUPABASE_URL')
    console.error('   SUPABASE_SERVICE_ROLE_KEY')
    console.error('\nPlease check your .env.local file')
    process.exit(1)
  }

  return { url: supabaseUrl, key: supabaseKey }
}

// Show help
function showHelp(): void {
  console.log(`
🏖️ Avent Properties - Production Seed Data Loader

Usage:
  npm run seed:production           Load production seed data
  npm run seed:production --clean   Clean existing data then load
  npm run seed:production --help    Show this help

Description:
  Loads curated luxury real estate data for Uruguay properties
  targeting Dubai investors. Includes:
  
  📋 4 Premium Real Estate Agencies
  🏠 6 Luxury Properties ($104K - $16.7M USD)
  📞 2 Sample Contact Requests from Dubai

Data Source:
  Curated from real-properties-ml.json (MercadoLibre scraping)
  Enhanced with luxury amenities and Dubai investor focus

Environment:
  Requires NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY
`)
}

// Parse command line arguments
function parseArgs(): { clean: boolean; help: boolean } {
  const args = process.argv.slice(2)
  return {
    clean: args.includes('--clean'),
    help: args.includes('--help')
  }
}

// Main execution
async function main(): Promise<void> {
  const { clean, help } = parseArgs()

  if (help) {
    showHelp()
    return
  }

  console.log('🏖️ Avent Properties - Production Seed Data Loader')
  console.log('================================================')

  try {
    // Validate environment
    const { url, key } = validateEnvironment()

    // Create Supabase client
    const supabase = createClient<Database>(url, key)

    // Test connection
    console.log('🔗 Testing database connection...')
    const { error: connectionError } = await supabase
      .from('agencies')
      .select('count')
      .limit(1)

    if (connectionError) {
      throw new Error(`Database connection failed: ${connectionError.message}`)
    }
    console.log('✓ Database connection successful')

    // Initialize seed loader
    const seedLoader = new ProductionSeedLoader(supabase)

    // Clean if requested
    if (clean) {
      console.log('\n🧹 Cleaning existing seed data...')
      await seedLoader.clean()
      console.log('✓ Existing data cleaned')
    }

    // Load production data
    console.log('\n📥 Loading production seed data...')
    await seedLoader.loadAll()

    console.log('\n🎉 Production seed data loading completed successfully!')
    console.log('\n🚀 Your Avent Properties database is ready for Dubai investors!')

  } catch (error) {
    console.error('\n❌ Error loading seed data:')
    console.error(error instanceof Error ? error.message : String(error))
    process.exit(1)
  }
}

// Handle process termination
process.on('SIGINT', () => {
  console.log('\n⏹️ Seed loading interrupted')
  process.exit(0)
})

process.on('unhandledRejection', (reason) => {
  console.error('\n❌ Unhandled rejection:', reason)
  process.exit(1)
})

// Run the script
if (require.main === module) {
  main().catch((error) => {
    console.error('❌ Fatal error:', error)
    process.exit(1)
  })
}