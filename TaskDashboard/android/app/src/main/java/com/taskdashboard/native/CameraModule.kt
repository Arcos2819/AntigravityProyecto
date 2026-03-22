package com.taskdashboard.native

import android.Manifest
import android.app.Activity
import android.content.Intent
import android.content.pm.PackageManager
import android.net.Uri
import android.os.Environment
import android.provider.MediaStore
import android.widget.Toast
import androidx.core.app.ActivityCompat
import androidx.core.content.ContextCompat
import androidx.core.content.FileProvider
import com.facebook.react.bridge.*
import java.io.File
import java.text.SimpleDateFormat
import java.util.*

class CameraModule(private val reactContext: ReactApplicationContext) :
    ReactContextBaseJavaModule(reactContext), ActivityEventListener {

    private var pickerPromise: Promise? = null
    private var currentPhotoPath: String? = null

    init {
        reactContext.addActivityEventListener(this)
    }

    override fun getName() = "CameraModule"

    @ReactMethod
    fun takePicture(promise: Promise) {
        val activity = reactContext.currentActivity
        if (activity == null) {
            promise.reject("NO_ACTIVITY", "No activity found")
            return
        }

        pickerPromise = promise

        // 1. Verificar permiso CAMERA
        if (ContextCompat.checkSelfPermission(reactContext, Manifest.permission.CAMERA) != PackageManager.PERMISSION_GRANTED) {
            // Solicitar permiso
            ActivityCompat.requestPermissions(activity, arrayOf(Manifest.permission.CAMERA), 100)
            // Note: In a real app we'd wait for onRequestPermissionsResult, but for this test we'll reject if not granted
            // or rely on the fact that the next call might work.
            // Better: rejected if not granted initially
            Toast.makeText(reactContext, "Permiso de cámara requerido", Toast.LENGTH_SHORT).show()
            promise.reject("PERMISSION_DENIED", "Camera permission denied")
            return
        }

        // 2. Lanzar Intent
        val takePictureIntent = Intent(MediaStore.ACTION_IMAGE_CAPTURE)
        if (takePictureIntent.resolveActivity(reactContext.packageManager) != null) {
            val photoFile: File? = try {
                createImageFile()
            } catch (ex: Exception) {
                promise.reject("FILE_ERROR", "Could not create image file")
                null
            }

            photoFile?.also {
                val photoURI: Uri = FileProvider.getUriForFile(
                    reactContext,
                    "${reactContext.packageName}.fileprovider",
                    it
                )
                takePictureIntent.putExtra(MediaStore.EXTRA_OUTPUT, photoURI)
                activity.startActivityForResult(takePictureIntent, 101)
            }
        } else {
            promise.reject("NO_CAMERA_APP", "No camera app available")
        }
    }

    private fun createImageFile(): File {
        val timeStamp: String = SimpleDateFormat("yyyyMMdd_HHmmss", Locale.US).format(Date())
        val storageDir: File? = reactContext.getExternalFilesDir(Environment.DIRECTORY_PICTURES)
        return File.createTempFile(
            "task_photo_${timeStamp}_",
            ".jpg",
            storageDir
        ).apply {
            currentPhotoPath = absolutePath
        }
    }

    override fun onActivityResult(activity: Activity, requestCode: Int, resultCode: Int, data: Intent?) {
        if (requestCode == 101) {
            if (resultCode == Activity.RESULT_OK) {
                val map = Arguments.createMap()
                map.putString("uri", "file://$currentPhotoPath")
                pickerPromise?.resolve(map)
            } else if (resultCode == Activity.RESULT_CANCELED) {
                pickerPromise?.resolve(null)
            } else {
                pickerPromise?.reject("CAMERA_ERROR", "Error capturing photo")
            }
            pickerPromise = null
        }
    }

    override fun onNewIntent(intent: Intent) {}
}
