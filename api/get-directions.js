export default async function handler(req, res) {
  const { start, goal, option } = req.query;
  
  const url = "https://maps.apigw.ntruss.com/map-direction/v1/driving";
  const headers = {
    "x-ncp-apigw-api-key-id": "do0za7n5da",
    "x-ncp-apigw-api-key": "M4wrfsvFXiqIQiMCH7p6QDwmCFgSzOwkBwZFNOZc",
  };
  
  try {
    const axios = (await import('axios')).default;
    
    const response = await axios.get(url, {
      params: { start, goal, option },
      headers: headers,
    });
    
    res.status(200).json(response.data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}