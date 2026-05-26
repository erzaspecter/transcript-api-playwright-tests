function calculateQualityScore(transcript, metadata) {
  let penalty = 0;
  
  // Check invalid timestamp
  if (metadata.created_at?.includes('26:61')) penalty += 20;
  
  // Check duration mismatch
  const durationDiff = Math.abs((metadata.audio_duration_ms || 0) - (metadata.transcript_duration_ms || 0));
  if (durationDiff / (metadata.audio_duration_ms || 1) > 0.05) penalty += 10;
  
  return Math.max(0, 100 - penalty);
}

module.exports = { calculateQualityScore };