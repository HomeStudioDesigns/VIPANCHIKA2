var APP_DATA = {
  "scenes": [
    {
      "id": "0-01",
      "name": "01",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 2.5740898502502025,
          "pitch": 0.3297156191951167,
          "rotation": 0,
          "target": "1-02"
        },
        {
          "yaw": 2.551077004084399,
          "pitch": 0.15432317384708227,
          "rotation": 0,
          "target": "2-03"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-02",
      "name": "02",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3733040604052704
      },
      "linkHotspots": [
        {
          "yaw": 3.1153025668574843,
          "pitch": 0.49651183072001537,
          "rotation": 0,
          "target": "2-03"
        },
        {
          "yaw": -0.07721507899776014,
          "pitch": 0.3383916158434772,
          "rotation": 0,
          "target": "0-01"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-03",
      "name": "03",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.041134431865778254,
          "pitch": 0.43424945902727075,
          "rotation": 0,
          "target": "1-02"
        },
        {
          "yaw": -0.052541936869189954,
          "pitch": 0.24178107396181758,
          "rotation": 0,
          "target": "0-01"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "02",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
