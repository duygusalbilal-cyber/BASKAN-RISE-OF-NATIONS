import unittest
from unittest.mock import patch
import media_pipeline as m
class MediaTests(unittest.TestCase):
    @patch("media_pipeline.ffmpeg")
    def test_speech(self, run):
        m.speech("input.mp4","out.wav")
        run.assert_called_once_with("-i","input.mp4","-vn","-ac","1","-ar","16000","-c:a","pcm_s16le","out.wav")
    @patch("media_pipeline.ffmpeg")
    def test_video(self, run):
        m.video("input.mp4","out.mp4","voice.wav")
        self.assertIn("1:a:0",run.call_args.args)
        self.assertEqual(run.call_args.args[-1],"out.mp4")
if __name__=="__main__":
    unittest.main()
