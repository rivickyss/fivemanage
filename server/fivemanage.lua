local function Upload(imageUrl)
    if not imageUrl or imageUrl == "" then return nil end

    local p = promise.new()
    local uploadId = math.random(10000, 99999)
    local eventName = "alura_lib:fm-proxy:result:" .. uploadId

    local resolved = false
    local handler
    handler = AddEventHandler(eventName, function(linkURL)
        if not resolved then
            resolved = true
            p:resolve(linkURL)
        end
    end)

    SetTimeout(15000, function()
        if not resolved then
            resolved = true
            p:resolve(nil)
        end
    end)

    TriggerEvent('alura_lib:fm-proxy:uploadFromUrl', imageUrl, uploadId, FIVEMANAGE_API_KEY)
    local result = Citizen.Await(p)
    RemoveEventHandler(handler)
    return result
end

exports('Upload', Upload)
