/** ThingsBoard RPC -> Tuya Command Encoder **/

var results = [];

switch (msg.method) {

    case "switch_led":

        results.push({
            contentType: "JSON",
            data: JSON.stringify({
                code: "switch_led",
                value: msg.params === "true"
            }),
            metadata: {
                deviceId: metadata.deviceName
            }
        });

        break;


case "work_mode":

    var mode;

    if (typeof msg.params === "string") {
        try {
            mode = JSON.parse(msg.params);
        } catch (e) {
            mode = msg.params;
        }
    } else {
        mode = msg.params;
    }

    results.push({
        contentType: "JSON",
        data: JSON.stringify({
            code: "work_mode",
            value: mode
        }),
        metadata: {
            deviceId: metadata.deviceName
        }
    });

    break;


    case "bright_value_v2":

        results.push({
            contentType: "JSON",
            data: JSON.stringify({
                code: "bright_value_v2",
                value: parseInt(msg.params)
            }),
            metadata: {
                deviceId: metadata.deviceName
            }
        });

        break;


    case "temp_value_v2":

        results.push({
            contentType: "JSON",
            data: JSON.stringify({
                code: "temp_value_v2",
                value: parseInt(msg.params)
            }),
            metadata: {
                deviceId: metadata.deviceName
            }
        });

        break;


    case "colour_data_v2":

        var color;

        if (typeof msg.params === "string") {
            color = JSON.parse(msg.params);
        } else {
            color = msg.params;
        }

        results.push({
            contentType: "JSON",
            data: JSON.stringify({
                code: "colour_data_v2",
                value: {
                    h: parseInt(color.h),
                    s: parseInt(color.s),
                    v: parseInt(color.v)
                }
            }),
            metadata: {
                deviceId: metadata.deviceName
            }
        });

        break;

}

return results;